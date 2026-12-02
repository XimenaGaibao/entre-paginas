from pwdlib import PasswordHash

password_hash = PasswordHash.recommended()

# Generar hash
def generar_hash(contrasena: str):
    return password_hash.hash(contrasena)

# Verificar hash
def verificar_contrasena(contrasena: str, hash_guardado: str):
    return password_hash.verify(contrasena, hash_guardado)
    
    