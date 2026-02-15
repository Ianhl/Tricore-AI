from prompts import SYSTEM_PROMPT, MODE_PROMPTS
import uuid
import os
import tempfile

AVAILABLE_MODES = [
    "study-buddy",
    "mr-broke",
    "captain-quizhook",
    "gym-bro",
    "detective-chalk",
    "sleep-deprived-grad",
    "customer-support",
    "un-paid-intern"
]


def select_mode_from_uuid(conversation_uuid):
    """
    Select a consistent mode based on conversation UUID.
    This ensures the same conversation always gets the same mode.
    
    :param conversation_uuid: UUID - The conversation's unique identifier
    :return: str - The selected mode name
    """
    # Convert UUID to integer for deterministic selection
    uuid_int = int(str(conversation_uuid).replace('-', ''), 16)
    
    # Use modulo to select from available modes
    mode_index = uuid_int % len(AVAILABLE_MODES)
    selected_mode = AVAILABLE_MODES[mode_index]
    
    print(f"Selected mode '{selected_mode}' for conversation {conversation_uuid}")
    return selected_mode


def build_messages(user_input, mode="study-buddy"):
    system_prompt = SYSTEM_PROMPT + MODE_PROMPTS.get(mode, "")

    messages = []
    messages.append({"role": "system", "content": system_prompt.strip()})
    messages.append({"role": "user", "content": user_input.strip()})
    
    return messages

def decide_params(mode):
    '''
    Docstring for decide_params
    
    :param mode: The mode of the study buddy, which can be "funny", "study-buddy", "exam-review", or others.
    :return: A tuple containing the temperature and presence_penalty values to be used for the language model.

    The function determines the appropriate temperature and presence_penalty settings based on the specified mode.
    '''
    # if mode == "funny":
    #     return 0.9, 0.9
    # elif mode in ("study-buddy", "exam-review"):
    #     return 0.2, 0.0
    # else:
    #     return 0.5, 0.5

    mode_params = {
    "study-buddy": (0.2, 0.0),          # Friendly, clear, consistent
    "mr-broke": (0.8, 0.7),             # Creative, dramatic, varied responses
    "captain-quizhook": (0.9, 0.8),     # Very theatrical, high variance for pirate creativity
    "gym-bro": (0.7, 0.6),              # Energetic, motivational, somewhat varied
    "detective-chalk": (0.6, 0.5),      # Noir storytelling, moderate creativity
    "sleep-deprived-grad": (0.7, 0.6),  # Chaotic but smart, good variance
    "customer-support": (0.4, 0.3),     # Professional but scripted, lower creativity
    "unpaid-intern": (0.6, 0.5),        # Bitter but competent, moderate variance
}
    
    return mode_params.get(mode, (0.5, 0.5))
    

async def text_to_speech(text: str, client) -> str:
    '''
    Docstring for text_to_speech
    
    :param text: str - The text to be converted to speech.
    :param client: AsyncOpenAI - An instance of the AsyncOpenAI client to interact with the OpenAI API.
    :return: The file path of the generated audio file.

    This function takes a string of text and uses the OpenAI API to generate a speech audio file. 
    It creates a unique session ID to ensure that each audio file has a unique name, saves the generated audio 
    to a temporary file, and returns the path to that file.
    '''
    session_id = str(uuid.uuid4())
    # output_path = os.path.join(tempfile.gettempdir(), f"audio_{session_id}.mp3")

    output_dir = "static/audio"
    os.makedirs(output_dir, exist_ok=True)

    # output_path = os.path.join(output_dir, f"audio_{session_id}.mp3")
    # output_path = os.path.join(output_dir, f"demo.mp3")

    filename = f"audio_{session_id}.mp3"
    output_path = os.path.join(output_dir, filename)


    with open(output_path, "wb") as audio_file:
        response = await client.audio.speech.create(
            model="gpt-4o-mini-tts",
            voice="alloy",
            input=text
        )
        
        # audio_bytes = response.read()
        # audio_file.write(audio_bytes)
        response.stream_to_file(output_path)
    
    return f"/static/audio/{filename}"


async def generate_flashcards_from_conversation(conversation_text: str, client) -> dict:
    '''
    Generate flashcards from a conversation using LLM
    
    :param conversation_text: str - The full conversation text to analyze
    :param client: AsyncOpenAI - An instance of the AsyncOpenAI client
    :return: dict - Contains flashcards list and summary
    '''
    
    system_prompt = """You are an expert educational content creator. Your task is to generate high-quality study flashcards from conversation transcripts.

Rules:
1. Generate 5-10 flashcards depending on content depth
2. Questions should be clear and focused on key concepts
3. Answers should be concise but complete (1-3 sentences)
4. Focus on important facts, definitions, formulas, and concepts
5. Avoid trivial or overly simple questions
6. Make questions specific and testable

Return ONLY valid JSON in this exact format:
{
  "flashcards": [
    {"question": "What is the definition of X?", "answer": "X is defined as..."},
    {"question": "How does Y work?", "answer": "Y works by..."}
  ],
  "summary": "Brief 1-2 sentence summary of what was discussed"
}"""

    user_prompt = f"""Based on the following conversation, generate educational flashcards:

Conversation:
{conversation_text}

Generate flashcards in JSON format."""

    try:
        response = await client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt}
            ],
            temperature=0.3,  # Lower temperature for more consistent output
            max_tokens=2000,
        )
        
        content = response.choices[0].message.content.strip()
        
        # Try to parse JSON from the response
        # Sometimes the model wraps it in ```json blocks
        if "```json" in content:
            content = content.split("```json")[1].split("```")[0].strip()
        elif "```" in content:
            content = content.split("```")[1].split("```")[0].strip()
        
        import json
        result = json.loads(content)
        
        # Validate the structure
        if "flashcards" not in result or not isinstance(result["flashcards"], list):
            raise ValueError("Invalid flashcard structure")
        
        # Ensure each flashcard has question and answer
        for card in result["flashcards"]:
            if "question" not in card or "answer" not in card:
                raise ValueError("Flashcard missing question or answer")
        
        return result
        
    except Exception as e:
        # Return a default error response if something goes wrong
        return {
            "flashcards": [
                {
                    "question": "Error generating flashcards",
                    "answer": f"There was an error: {str(e)}"
                }
            ],
            "summary": "Unable to generate flashcards from this conversation."
        }

