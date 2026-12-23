import cloudinary from "@/lib/cloudinary";
import { isAdmin } from "@/lib/auth";

export const runtime = "nodejs";

const MAX_IMAGE_BYTES = 10 * 1024 * 1024;

const IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
]);

type CloudinaryUploadResult = {
  secure_url: string;
};

export async function POST(req: Request) {
  try {
    if (!(await isAdmin())) {
      return Response.json(
        {
          success: false,
          error: "Unauthorized",
        },
        { status: 401 }
      );
    }

    const contentLength = Number(
      req.headers.get("content-length")
    );

    if (contentLength > MAX_IMAGE_BYTES + 1024 * 1024) {
      return Response.json(
        {
          success: false,
          error: "Upload too large",
        },
        { status: 413 }
      );
    }

    const formData = await req.formData();
    const file = formData.get("file");

    if (!(file instanceof File) || file.size === 0) {
      return Response.json(
        {
          success: false,
          error: "No file uploaded",
        },
        { status: 400 }
      );
    }

    if (file.size > MAX_IMAGE_BYTES) {
      return Response.json(
        {
          success: false,
          error: "Maximum image size is 10 MB",
        },
        { status: 413 }
      );
    }

    if (!IMAGE_TYPES.has(file.type)) {
      return Response.json(
        {
          success: false,
          error: "Invalid file type",
        },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(
      await file.arrayBuffer()
    );

    const result =
      await new Promise<CloudinaryUploadResult>(
        (resolve, reject) => {
          cloudinary.uploader
            .upload_stream(
              {
                folder: "new-site",
                resource_type: "image",
                allowed_formats: [
                  "jpg",
                  "jpeg",
                  "png",
                  "webp",
                  "gif",
                  "avif",
                ],
              },
              (error, res) => {
                if (error) {
                  reject(error);
                  return;
                }

                if (!res) {
                  reject(new Error("Upload failed"));
                  return;
                }

                resolve({
                  secure_url: res.secure_url,
                });
              }
            )
            .end(buffer);
        }
      );

    return Response.json({
      url: result.secure_url,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        error: "Upload failed",
      },
      { status: 500 }
    );
  }
}