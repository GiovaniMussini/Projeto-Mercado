from sqlalchemy.orm import Session
from datetime import date
from core.database import SessionLocal, Base, engine
from core.security import get_password_hash
from models.user import User
from models.product import Product

def run_seed():
    print("Criando tabelas...")
    Base.metadata.create_all(bind=engine)
    
    db: Session = SessionLocal()
    
    try:
        # Criar usuários de teste
        funcionario = db.query(User).filter(User.email == "funcionario@mercado.com").first()
        if not funcionario:
            funcionario = User(
                nome="Carlos Funcionário",
                email="funcionario@mercado.com",
                hashed_password=get_password_hash("123456"),
                role="FUNCIONARIO"
            )
            db.add(funcionario)
            
        cliente = db.query(User).filter(User.email == "cliente@mercado.com").first()
        if not cliente:
            cliente = User(
                nome="Maria Cliente",
                email="cliente@mercado.com",
                hashed_password=get_password_hash("123456"),
                role="CLIENTE"
            )
            db.add(cliente)
            
        # Criar produtos
        if db.query(Product).count() == 0:
            produtos = [
                Product(nome="Arroz 5kg", preco=25.90, categoria="Alimentos Básicos", corredor="A1", data_chegada=date(2023, 10, 1)),
                Product(nome="Feijão 1kg", preco=8.50, categoria="Alimentos Básicos", corredor="A1", data_chegada=date(2023, 10, 2)),
                Product(nome="Óleo de Soja", preco=6.20, categoria="Alimentos Básicos", corredor="A2", data_chegada=date(2023, 10, 5)),
                Product(nome="Sabão em Pó 1kg", preco=14.90, categoria="Limpeza", corredor="B1", data_chegada=date(2023, 10, 10)),
                Product(nome="Detergente", preco=2.30, categoria="Limpeza", corredor="B1", data_chegada=date(2023, 10, 15)),
                Product(nome="Leite Integral", preco=4.80, categoria="Laticínios", corredor="C1", data_chegada=date(2023, 10, 20)),
            ]
            db.add_all(produtos)
            
        db.commit()
        print("Seed concluído com sucesso!")
        print("Usuários:")
        print(" - Funcionário: funcionario@mercado.com / 123456")
        print(" - Cliente: cliente@mercado.com / 123456")
        
    except Exception as e:
        print(f"Erro no seed: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    run_seed()
