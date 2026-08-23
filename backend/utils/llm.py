import os
import time

from dotenv import load_dotenv
from google import genai


# =========================================================
# LOAD ENVIRONMENT VARIABLES
# =========================================================

load_dotenv()


# =========================================================
# GEMINI API CLIENT
# =========================================================

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if not GEMINI_API_KEY:
    raise RuntimeError(
        "GEMINI_API_KEY is missing from the .env file."
    )


client = genai.Client(
    api_key=GEMINI_API_KEY
)


# =========================================================
# GEMINI MODEL
# =========================================================

MODEL_NAME = "gemini-3.6-flash"


# =========================================================
# GENERATE TEXT
# =========================================================

def generate(prompt):

    retries = 3

    for attempt in range(retries):

        try:

            print("=" * 60)
            print("Gemini request started")
            print("Model:", MODEL_NAME)
            print("Attempt:", attempt + 1)
            print("=" * 60)

            response = client.models.generate_content(
                model=MODEL_NAME,
                contents=prompt,
            )

            # ---------------------------------------------
            # CHECK RESPONSE
            # ---------------------------------------------

            if response is None:
                raise RuntimeError(
                    "Gemini returned an empty response object."
                )

            text = response.text

            if not text:
                raise RuntimeError(
                    "Gemini returned an empty response."
                )

            print("=" * 60)
            print("Gemini response received successfully.")
            print("=" * 60)

            return text.strip()


        except Exception as e:

            print("=" * 60)
            print("GEMINI ERROR")
            print("Attempt:", attempt + 1)
            print("Error type:", type(e).__name__)
            print("Error:", str(e))
            print("=" * 60)


            if attempt < retries - 1:

                print(
                    f"Gemini request failed. "
                    f"Retrying in 3 seconds..."
                )

                time.sleep(3)

            else:

                print("=" * 60)
                print("Gemini failed after all retries.")
                print("=" * 60)

                raise