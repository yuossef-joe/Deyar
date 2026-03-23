// Image processing service — Phase 5 (S3 + Sharp pipeline)
// Placeholder: implement after MVP is stable

export const imageService = {
  async processAndUpload(
    _fileBuffer: Buffer,
    _filename: string,
  ): Promise<{ url: string; lqip: string }> {
    // TODO (Phase 5):
    // 1. Resize with Sharp to max 1920px wide
    // 2. Convert to WebP with quality 80
    // 3. Generate LQIP (Low Quality Image Placeholder) — tiny 20px blur
    // 4. Upload both to S3 bucket
    // 5. Return CDN URL + LQIP base64 string
    throw new Error("Image service not yet implemented — Phase 5");
  },

  async deleteFromS3(_key: string): Promise<void> {
    // TODO (Phase 5): delete object from S3
    throw new Error("Image service not yet implemented — Phase 5");
  },
};
