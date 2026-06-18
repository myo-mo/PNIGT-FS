export function genererNumeroSuivi() {
  const caracteres =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"

  let code = ""

  for (let i = 0; i < 4; i++) {
    code += caracteres.charAt(
      Math.floor(Math.random() * caracteres.length)
    )
  }

  return `SCI-${code}-${new Date().getFullYear()}`
}