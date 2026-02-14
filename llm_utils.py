from prompts import SYSTEM_PROMPT, MODE_PROMPTS
import uuid
import os
import tempfile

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
    if mode == "funny":
        return 0.9, 0.9
    elif mode in ("study-buddy", "exam-review"):
        return 0.2, 0.0
    else:
        return 0.5, 0.5
    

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