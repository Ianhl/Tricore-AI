from openai import AsyncOpenAI
import asyncio
import os
from fastapi import FastAPI
from llm_utils import build_messages, decide_params, text_to_speech
from pydantic import BaseModel
OPENAI_API_KEY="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"

client = AsyncOpenAI(
    api_key=OPENAI_API_KEY
)

app = FastAPI()

class StudyRequest(BaseModel):
    user_text: str
    mode: str = "study-buddy"

@app.post("/study")
async def study(request: StudyRequest):
    '''
    Docstring for study
    
    :param request: StudyRequest - The request object containing user text and mode.
    :return: A dictionary containing the text response and the file path of the generated audio.

    This function handles the study endpoint. 
    It builds the messages for the language model based on the user input and mode, decides the appropriate parameters for the model, 
    generates a text response using the OpenAI API, converts that text response to speech, 
    and returns both the text response and the path to the generated audio file.
    '''
    messages = build_messages(request.user_text, request.mode)
    
    temperature, presence_penalty = decide_params(request.mode)

    response = await client.chat.completions.create(
        model="gpt-4o-mini",
        messages=messages,
        max_tokens=100,
        temperature = temperature,
        presence_penalty = presence_penalty
        
    )
    
    text_response = response.choices[0].message.content

    # Convert the text response to speech and get the file path
    audio_file_path = text_to_speech(text_response)

    return {
        "response": text_response,
        "audio_file_path": audio_file_path
    }

result = asyncio.run(study(StudyRequest(user_text="What is RAM?", mode="funny")))
# print("=== AI Response ===")
# print(result["response"])
print("\n=== Audio File Path ===")
print(result["audio_file_path"])

    