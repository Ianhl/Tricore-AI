import httpx
from prompts import SYSTEM_PROMPT, MODE_PROMPTS
import uuid
import os
import tempfile
from gradio_client import Client, handle_file

HF_TOKEN = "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"  # paste token here
audio_client = None

def get_audio_client():
    global audio_client
    if audio_client is None:
        audio_client = Client(
            "sades-telly/dia-tts-private",
            token=HF_TOKEN,
            httpx_kwargs={
                "timeout": httpx.Timeout(180.0)
            }
        )
    return audio_client

audio_client = get_audio_client()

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
    
def make_text_to_speech_input(text: str) -> str:
    '''
    Docstring for make_text_to_speech_input
    
    :param text: The text to be converted to speech.
    :return: A formatted string that serves as input for the text-to-speech model.

    This function takes a string of text and formats it in a way that is suitable for input to the text-to-speech model. 
    It can include any necessary prefixes or formatting required by the model to generate the desired audio output.
    '''
    text_input = text.splitlines()
    text_input = [line for line in text_input if line.strip() != ""]  # Remove empty lines
    
    for a in range(len(text_input)):
        # Replace . ? ! with dash
        # text_input[a] = text_input[a].replace(".", "-").replace("?", "-").replace("!", "-")
        # # Add [S1] at the start of each line
        text_input[a] = "[S1] " + text_input[a]
        print(text_input[a])
    
    return "\n".join(text_input)
# async def text_to_speech(text: str, client, mode) -> str:
#     '''
#     Docstring for text_to_speech
    
#     :param text: str - The text to be converted to speech.
#     :param client: AsyncOpenAI - An instance of the AsyncOpenAI client to interact with the OpenAI API.
#     :return: The file path of the generated audio file.

#     This function takes a string of text and uses the OpenAI API to generate a speech audio file. 
#     It creates a unique session ID to ensure that each audio file has a unique name, saves the generated audio 
#     to a temporary file, and returns the path to that file.
#     '''
#     session_id = str(uuid.uuid4())
#     output_path = os.path.join(tempfile.gettempdir(), f"audio_{session_id}.mp3")

#     with open(output_path, "wb") as audio_file:
#         response = await client.audio.speech.create(
#             model="gpt-4o-mini-tts",
#             voice="fable" if mode == "funny" else "alloy",
#             input=text
#         )
        
#         audio_bytes = response.read()
#         audio_file.write(audio_bytes)
    
#     return output_path

transcription_input = """
Wait a minute. Wait. Wait a minute. Hold, wait. 
First of all, you're not gonna speed past that. 
Like you didn't just say what you just said.
"""


def text_to_speech(text: str) -> str:
    try:
        result = audio_client.predict(
            text_input=make_text_to_speech_input(text),
            audio_prompt_input=None,
            transcription_input='',
            max_new_tokens=4000,
            cfg_scale=2.8,
            temperature=1.05,
            top_p=0.95,
            cfg_filter_top_k=30,
            speed_factor=.98,
            api_name="/generate_audio"
        )
        # result IS the generated audio file path
        return result
    except Exception as e:
        print(f"Warning: Audio generation failed ({str(e)}). Returning placeholder.")
        return f"audio_generation_failed.mp3"
