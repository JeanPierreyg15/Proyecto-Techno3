import type Dimensions from "./Dimensions";
import type Specs from "./Specs";

// export interface ProductApiPOST {
//   nombre: string;
//   titulo: string;
//   subtitulo: string;
//   link: string;
//   descripcion: string;
//   stock: number;
//   precio: number;
//   seccion: string;
//   especificaciones: string[];
//   imagenes: ImagenForm[];
//   textos_alt: string[];
//   relacionados: number[];
//   etiquetas: {
//     meta_titulo: string;
//     meta_descripcion: string;
//   };
// }

// Interface para el formulario de producto
export interface ProductFormularioPOST {
  nombre: string;
  porque_elegirnos: string;
  producto_id?: number | string;
  titulo: string;
  subtitulo: string;
  link: string;
  descripcion: string;
  stock: number;
  precio: number;
  seccion: string;
  especificaciones: string[];
  dimensiones: Dimensions;
  imagenes: ImagenForm[];
  relacionados: number[];
  textos_alt: string[];
  imagen_popup?: File | string | null;
  texto_alt_popup?: string;
  imagen_popup2?: File | string | null;
  texto_alt_popup2?: string;
  imagen_email?: File | string | null;
  asunto: string; 
  mensaje_email: string;
  imagen_whatsapp?: File |string| null;
  texto_alt_whatsapp?: string;
  video_url?: string;
  email_btn_text?: string;
  email_btn_link?: string;
  email_btn_bg_color?: string;
  email_btn_text_color?: string;
  detalle_titulo_tamano?: string;
  detalle_titulo_color?: string;
  detalle_titulo_estilo?: string;
  etiqueta: {
    keywords: string[];
    meta_titulo: string;
    meta_descripcion: string;
    popup_estilo: string;
    popup3_sin_fondo?: boolean;
    titulo_popup_1?: string;
    titulo_popup_2?: string;
    titulo_popup_3?: string;
    titulo_detalle_producto_size?: string;
    titulo_detalle_producto_color?: string;
    titulo_detalle_producto_style?: string;
    popup_button_color?: string;
    popup_text_color?: string;
    popup_button_text?: string;
  };
}

// Usado en la base de datos o en el GET
export interface ImagenBack {
  titulo: string;
  id: number;
  url_imagen: string;
  texto_alt_SEO: string;
  imageTitle?: string;
  asunto?: string; 
  tipo?: string; // 'galeria', 'popup', 'email'
  whatsapp_mensaje?: string;
  email_mensaje?: string;
  email_btn_text?: string;
  email_btn_link?: string;
  email_btn_bg_color?: string;
  email_btn_text_color?: string;
  detalle_titulo_tamano?: string;
  detalle_titulo_color?: string;
  detalle_titulo_estilo?: string;
}


export interface ImagenEditada {
  id: number;
  file: File;
  alt: string;
  ttl: string;
}

// Usado para el formulario de creación/edición
export interface ImagenForm {
  id?: number;
  url_imagen: File | string | null;
  original_path?: string;
  texto_alt_SEO: string;
  imageTitle?: string;
  cacheKey?: number;
}

export type ProductoPublico = Omit<Producto, "precio" | "stock" | "productos_relacionados"> & {
  productos_relacionados: ProductoPublico[] | null;
};

export default interface Producto {
  id: number;
  nombre: string;
  porque_elegirnos: string;
  seccion: string;
  link: string;
  titulo: string;
  subtitulo: string;
  descripcion: string;
  especificaciones: {valor: string}[];
  productos_relacionados: Producto[] | null;
  imagenes: ImagenBack[]; // las adicionales
  producto_imagenes?: ImagenBack[]; // Todas las imágenes incluyendo popup
  stock: number;
  precio: number;
  video_url?: string;
  createdAt: string | null;
  detalle_titulo_tamano?: string;
  detalle_titulo_color?: string;
  detalle_titulo_estilo?: string;
  etiqueta: {
    keywords: string
    meta_titulo: string;
    meta_descripcion: string;
    popup_estilo: string;
    popup3_sin_fondo?: boolean;
    titulo_popup_1?: string;
    titulo_popup_2?: string;
    titulo_popup_3?: string;
    titulo_detalle_producto_size?: string;
    titulo_detalle_producto_color?: string;
    titulo_detalle_producto_style?: string;
    popup_button_color?: string;
    popup_text_color?: string;
    popup_button_text?: string;
  };
  dimensiones: {
    largo: string;
    alto: string;
    ancho: string;
  }
  email_btn_text?: string;
  email_btn_link?: string;
  email_btn_bg_color?: string;
  email_btn_text_color?: string;
}

// valores por defecto para guardar o editar
export const defaultValuesProduct: ProductFormularioPOST = {
  nombre: "",
  porque_elegirnos: "",
  titulo: "",
  subtitulo: "",
  descripcion: "",
  link: "",
  stock: 100,
  precio: 199.99,
  seccion: "Negocio",
  especificaciones: [],
  etiqueta: {
    keywords: [""],
    meta_titulo: "",
    meta_descripcion: "",
    popup_estilo: "estilo1",
    popup3_sin_fondo: false,
    titulo_popup_1: "",
    titulo_popup_2: "",
    titulo_popup_3: "",
    titulo_detalle_producto_size: "24",
    titulo_detalle_producto_color: "#015f86",
    titulo_detalle_producto_style: "negrita",
    popup_button_color: "#008B8B",
    popup_text_color: "#000000",
    popup_button_text: "¡COTIZA AHORA!",
  },
  relacionados: [],
  imagenes: [
    {
      url_imagen: null,
      texto_alt_SEO: "",
    },
    {
      url_imagen: null,
      texto_alt_SEO: "",
    },
    {
      url_imagen: null,
      texto_alt_SEO: "",
    },
    {
      url_imagen: null,
      texto_alt_SEO: "",
    },
    {
      url_imagen: null,
      texto_alt_SEO: "",
    },
  ],
  textos_alt: [],
  dimensiones: {
    alto: "",
    largo: "",
    ancho: ""
  },
  imagen_popup: null,
  texto_alt_popup: "",
  imagen_popup2: null,
  texto_alt_popup2: "",
  imagen_email: null,
  asunto: "",
  mensaje_email: "",
  imagen_whatsapp: null,
  texto_alt_whatsapp: "",
  video_url: "",
  email_btn_text: "COTIZAR AHORA",
  email_btn_link: "",
  email_btn_bg_color: "#000000",
  email_btn_text_color: "#FFFFFF",
  detalle_titulo_tamano: "24",
  detalle_titulo_color: "#015f86",
  detalle_titulo_estilo: "negrita",
};
