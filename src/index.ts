import axios from "axios";
import { getRandomData } from "./utils/lib";

const url = "https://100x-valentine-party-2026-production.up.railway.app/open-user";

async function main() {
  const data = getRandomData();
  setInterval(async () => {
    const res = await axios.post(`${url}`, data);
    console.log(res.data);
  }, 10);
}
main();
