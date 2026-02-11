export function getRandomData() {
  return {
    "name": `Fuck your valentine ${Math.random()}`,
    "dob": "2000-06-21",
    "gender": "male",
    "email": `teraBaap${Math.random()}${Math.random()}${Math.random()}${Math.random()}@gmail.com`,
    "phone": `${Math.floor(1000000000 + Math.random() * 9000000000)}`
  }
}
