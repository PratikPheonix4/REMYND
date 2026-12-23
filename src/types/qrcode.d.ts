declare module "qrcode" {
  export interface QRCodeOptions {
    type?: "svg" | "png" | "utf8" | "terminal" | "binary";
    size?: number;
    margin?: number;
    scale?: number;
    color?: { dark?: string; light?: string };
  }
  export interface QRCodeModules {
    size: number;
    data: Record<string, number>;
  }
  export interface QRCode {
    modules: QRCodeModules;
    version: number;
    errorCorrectionLevel: string;
    maskPattern: number;
    segments: any[];
  }
  export function create(text: string, options?: QRCodeOptions): QRCode;
}
