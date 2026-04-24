from pydantic import BaseModel
from datetime import date
from typing import Optional

class ProductBase(BaseModel):
    nome: str
    preco: float
    categoria: str
    corredor: str
    data_chegada: date

class ProductCreate(ProductBase):
    pass

class ProductUpdate(BaseModel):
    nome: Optional[str] = None
    preco: Optional[float] = None
    categoria: Optional[str] = None
    corredor: Optional[str] = None
    data_chegada: Optional[date] = None

class ProductResponse(ProductBase):
    id: int

    class Config:
        from_attributes = True
