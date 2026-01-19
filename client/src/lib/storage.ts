import { nanoid } from "nanoid";

/**
 * 上传文件到S3存储
 * @param file 文件对象
 * @param prefix 文件路径前缀
 * @returns 返回文件URL和fileKey
 */
export async function storagePut(
  file: File,
  prefix: string = "uploads"
): Promise<{ url: string; fileKey: string }> {
  // 读取文件内容
  const arrayBuffer = await file.arrayBuffer();
  const buffer = new Uint8Array(arrayBuffer);
  
  // 分块处理大文件，避免栈溢出
  const chunkSize = 8192; // 每次处理8KB
  let binaryString = '';
  for (let i = 0; i < buffer.length; i += chunkSize) {
    const chunk = buffer.subarray(i, Math.min(i + chunkSize, buffer.length));
    binaryString += String.fromCharCode(...Array.from(chunk));
  }
  const base64Data = btoa(binaryString);

  // 调用后端通用文件上传API（使用tRPC格式）
  const response = await fetch("/api/trpc/upload.file", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      "0": {
        json: {
          base64Data,
          contentType: file.type,
          prefix,
        }
      }
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error("Upload error:", errorText);
    throw new Error("文件上传失败");
  }

  const result = await response.json();
  return { 
    url: result[0].result.data.url, 
    fileKey: result[0].result.data.fileKey 
  };
}
