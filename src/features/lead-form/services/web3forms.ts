import type { Web3FormsResponse } from "../types";

const ENDPOINT = "https://api.web3forms.com/submit";

export async function submitToWeb3Forms(
  formData: FormData,
): Promise<Web3FormsResponse> {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
  if (!accessKey) {
    throw new Error("Missing NEXT_PUBLIC_WEB3FORMS_KEY in ..env.local");
  }

  formData.append("access_key", accessKey);
  formData.append("subject", "New inspection request - Windows & Siding landing");
  formData.append("from_name", "New Edge Improvement Landing");

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { Accept: "application/json" },
    body: formData,
  });

  return res.json();
}
