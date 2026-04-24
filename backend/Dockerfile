FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

# Expõe a porta 8000
EXPOSE 8000

# Executa o seed e depois sobe a aplicação
CMD python seed.py && uvicorn main:app --host 0.0.0.0 --port 8000
