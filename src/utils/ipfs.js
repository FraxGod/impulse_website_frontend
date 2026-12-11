import axios from "axios";
import { env } from "../core/service/envconfig";

const PINATA_BASE_URL = "https://api.pinata.cloud/pinning";

/**
 * Upload FILE (PDF, CSV, ZIP, etc.)
 */
export async function uploadFileToIPFS(file) {
  const url = `${PINATA_BASE_URL}/pinFileToIPFS`;

  const formData = new FormData();
  formData.append("file", file);

  const res = await axios.post(url, formData, {
    maxBodyLength: "Infinity",
    headers: {
      "Content-Type": "multipart/form-data",
      pinata_api_key: env.PINATA_API_KEY,
      pinata_secret_api_key: env.PINATA_SECRET_KEY,
      Authorization: `Bearer ${env.PINATA_JWT}`
    }
  });

  return res.data.IpfsHash; // CID
}

/**
 * Upload JSON (metadata)
 */
export async function uploadJSONToIPFS(json) {
  const url = `${PINATA_BASE_URL}/pinJSONToIPFS`;

  const res = await axios.post(url, json, {
    headers: {
      "Content-Type": "application/json",
      pinata_api_key: env.PINATA_API_KEY,
      pinata_secret_api_key: env.PINATA_SECRET_KEY,
      Authorization: `Bearer ${env.PINATA_JWT}`
    }
  });

  return res.data.IpfsHash; // CID
}
