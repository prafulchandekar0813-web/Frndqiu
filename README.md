# A Little Crush Quiz — Flask + Render

## Local run
Install dependencies with `pip install -r requirements.txt`, copy `.env.example` to `.env`, set `VALID_NAME`, `VALID_BIRTHDAY` (YYYY-MM-DD), and `SECRET_KEY`, then run `python app.py`.

## Render
Push to GitHub without `.env`. Create a Render Web Service. Build command: `pip install -r requirements.txt`. Start command: `gunicorn app:app`. Add `VALID_NAME`, `VALID_BIRTHDAY`, and `SECRET_KEY` under Render Environment. `render.yaml` is included.

## Flow
- Correct name and birthday: cloud says “I knew perfectly!”
- Sport: Hockey is correct. Wrong answers each show a different playful cloud; Hockey says “I said I knew it!”
- Friends: Esha, Kali, Shivangi, Shivangi sis, Sheetal, Praful. Sheetal and Praful show “It's your choice, not mine!”
- Final page: “Happy New Year, [name]!” with falling snow.
