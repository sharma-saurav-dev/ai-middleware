from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes.prompt import router as prompt_router

app = FastAPI(title='AI Prompt Windsurf Middleware')

app.add_middleware(
    CORSMiddleware,
    allow_origins=['*'],
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)

app.include_router(prompt_router, prefix='')
