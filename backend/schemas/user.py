from pydantic import BaseModel, EmailStr

class UserBase(BaseModel):
    email: EmailStr
    nome: str

class UserCreate(UserBase):
    password: str
    confirm_password: str
    role: str # "FUNCIONARIO" ou "CLIENTE"

class UserResponse(UserBase):
    id: int
    role: str

    class Config:
        from_attributes = True
