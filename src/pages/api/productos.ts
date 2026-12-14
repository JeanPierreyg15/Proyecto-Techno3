import { config } from "../../../config";
import { toPublicProduct } from "../../utils/publicProduct";

export async function GET(context: any) {
  try {
    const res = await fetch(`${config.apiUrl}${config.endpoints.productos.list}`);
    if (!res.ok) {
      return new Response(JSON.stringify({ data: [], error: true }), { status: 500 });
    }
    const json = await res.json();

    let data = [];
    if (Array.isArray(json)) {
      data = json;
    } else if (Array.isArray(json.data)) {
      data = json.data;
    }
    return new Response(JSON.stringify({ data: data.map(toPublicProduct) }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (err) {
    return new Response(JSON.stringify({ data: [], error: true }), { status: 500 });
  }
}
