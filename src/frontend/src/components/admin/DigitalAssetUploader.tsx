import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Upload, X, FileImage, File } from 'lucide-react';
import { ExternalBlob } from '../../backend';
import { toast } from 'sonner';

interface DigitalAssetUploaderProps {
  previewImage: ExternalBlob | null;
  digitalFiles: ExternalBlob[];
  onPreviewImageChange: (blob: ExternalBlob | null) => void;
  onDigitalFilesChange: (blobs: ExternalBlob[]) => void;
}

export default function DigitalAssetUploader({
  previewImage,
  digitalFiles,
  onPreviewImageChange,
  onDigitalFilesChange,
}: DigitalAssetUploaderProps) {
  const [previewProgress, setPreviewProgress] = useState(0);
  const [fileProgress, setFileProgress] = useState<{ [key: string]: number }>({});

  const handlePreviewUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file');
      return;
    }

    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((percentage) => {
        setPreviewProgress(percentage);
      });
      onPreviewImageChange(blob);
      toast.success('Preview image uploaded');
    } catch (error) {
      toast.error('Failed to upload preview image');
      console.error(error);
    }
  };

  const handleDigitalFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    try {
      const newBlobs: ExternalBlob[] = [];
      for (const file of files) {
        const bytes = new Uint8Array(await file.arrayBuffer());
        const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((percentage) => {
          setFileProgress((prev) => ({ ...prev, [file.name]: percentage }));
        });
        newBlobs.push(blob);
      }
      onDigitalFilesChange([...digitalFiles, ...newBlobs]);
      toast.success(`${files.length} file(s) uploaded`);
    } catch (error) {
      toast.error('Failed to upload files');
      console.error(error);
    }
  };

  const removeDigitalFile = (index: number) => {
    const updated = digitalFiles.filter((_, i) => i !== index);
    onDigitalFilesChange(updated);
  };

  return (
    <div className="space-y-4">
      {/* Preview Image */}
      <div className="space-y-2">
        <Label>Preview Image *</Label>
        <div className="rounded-lg border border-dashed p-4">
          {previewImage ? (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileImage className="h-5 w-5 text-muted-foreground" />
                  <span className="text-sm">Preview image uploaded</span>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() => onPreviewImageChange(null)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              {previewProgress > 0 && previewProgress < 100 && (
                <Progress value={previewProgress} />
              )}
            </div>
          ) : (
            <label className="flex cursor-pointer flex-col items-center gap-2 py-4">
              <Upload className="h-8 w-8 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Click to upload preview image</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handlePreviewUpload}
              />
            </label>
          )}
        </div>
      </div>

      {/* Digital Files */}
      <div className="space-y-2">
        <Label>Digital Files * (Downloadable)</Label>
        <div className="space-y-2">
          {digitalFiles.map((file, index) => (
            <div key={index} className="flex items-center justify-between rounded-lg border p-3">
              <div className="flex items-center gap-2">
                <File className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">Digital file {index + 1}</span>
              </div>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => removeDigitalFile(index)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))}
          <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed p-4 hover:bg-muted/50">
            <Upload className="h-5 w-5 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Add digital files</span>
            <input
              type="file"
              multiple
              className="hidden"
              onChange={handleDigitalFileUpload}
            />
          </label>
        </div>
      </div>
    </div>
  );
}
