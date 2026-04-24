from sqlalchemy import Column, Integer, String, Float, Date
from core.database import Base

class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    nome = Column(String, index=True, nullable=False)
    preco = Column(Float, nullable=False)
    categoria = Column(String, index=True, nullable=False)
    corredor = Column(String, nullable=False)
    data_chegada = Column(Date, nullable=False)
