/**
 * @abstract Config file
 * @description Este archivo contiene la configuración de la aplicación.
 * para esto, se ha creado un objeto config que contiene la url de la api y los endpoints.
 * Los endpoints estan divididos por secciones, como auth, users, clientes, productos y blogs.
 **/
export const config = {
  apiUrl: import.meta.env.PUBLIC_API_URL, // URL de la API
  environment: import.meta.env.MODE || "development", // Entorno de la aplicación, por defecto development
  endpoints: {
    auth: {
      // Endpoints de autenticación
      login: "/api/v1/auth/login",
      logout: "/api/v1/auth/logout",
      refresh: "/api/v1/auth/refresh",
    },
    users: {
      // Endpoints de usuarios
      list: "/api/v1/users",
      detail: (id: number | string) => `/api/v1/users/${id}`,
      create: "/api/v1/users",
      update: (id: number | string) => `/api/v1/users/${id}`,
      delete: (id: number | string) => `/api/v1/users/${id}`,
    },
    clientes: {
      // Endpoints de clientes
      list: "/api/v1/clientes",
      detail: (id: number | string) => `/api/v1/clientes/${id}`,
      create: "/api/v1/clientes",
      update: (id: number | string) => `/api/v1/clientes/${id}`,
      delete: (id: number | string) => `/api/v1/clientes/${id}`,
    },
    productos: {
      // Endpoints de productos
      // Cambiar a v2 cuando sea necesario
      list: "/api/v1/productos",
      all: "/api/v1/productos/all", // Endpoint específico para productos tipo 'a'
      detail: (id: number | string) => `/api/v1/productos/${id}`,
      create: "/api/v1/productos",
      update: (id: number | string) => `/api/v1/productos/${id}`,
      delete: (id: number | string) => `/api/v1/productos/${id}`,
    },
    blogs: {
      // Endpoints de blogs
      list: "/api/v1/blogs",
      detail: (id: number | string) => `/api/v1/blogs/${id}`,
      create: "/api/v1/blogs",
      update: (id: number | string) => `/api/v1/blogs/${id}`,
      delete: (id: number | string) => `/api/v1/blogs/${id}`,
    },
    email: {
      //Endpoints de emails
      sendEmailByProductLink: "/api/v1/emails/product-link",
    },
    whatsapp: {
      //Endpoints de whatsapp
      info: "/api/v1/whatsapp/solicitar-info-producto",
      requestQR: "/api/v1/whatsapp/request-qr",
      resetSession: "/api/v1/whatsapp/reset",
      /** Endpoints para manejar templates de whatsapp */
      getTemplateByProduct: (productoId: number | string) => `/api/v1/whatsapp/template/product/${productoId}`,
      updateTemplateByProduct: (productoId: number | string) => `/api/v1/whatsapp/template/product/${productoId}`,
      deleteTemplateByProduct: (productoId: number | string) => `/api/v1/whatsapp/template/product/${productoId}`,
    },
    reclamaciones: {
      // Endpoints de reclamaciones
      list: "/api/v1/admin/claims",
      detail: (id: number | string) => `/api/v1/admin/claims/${id}`,
      updateStatus: (id: number | string) => `/api/v1/admin/claims/${id}/status`,
      create: "/api/v1/claims",
      // Endpoint para obtener estadísticas de reclamaciones
      all: "api/v1/claim-form-data",
    },
    configuracion: {
      // Endpoints de configuración
      contacto: "/api/v1/configuracion/contacto",
      redes: "/api/v1/configuracion/redes",
      horario: "/api/v1/configuracion/horario",
    },
    popups: {
      getSettings: "/api/v1/popup-settings/public",
      submit: "/api/v1/whatsapp/popup-submission",
    },
    chatbot: {
      newIcon: "/api/v1/chatbot/icon",
      getIcon: "/api/v1/chatbot/icon",
      newHeadColor: "/api/v1/chatbot/head-color",
      getHeadColor: "/api/v1/chatbot/head-color",
      newSalute: "/api/v1/chatbot/salute",
      getSalute: "/api/v1/chatbot/salute",
      newPosition: "/api/v1/chatbot/posicion",
      getPosition: "/api/v1/chatbot/posicion",
    }
  },
  socket: {
    whatsapp: import.meta.env.PUBLIC_WHATSAPP_SOCKET_URL?.trim() || "",
  }
};

export const getApiUrl = (endpoint: string) => {
  const baseUrl = config.apiUrl ? String(config.apiUrl).replace(/\/+$/, "") : "";
  const url = baseUrl ? `${baseUrl}${endpoint}` : endpoint;
  if (config.environment !== "production") {
    console.debug(`[${config.environment}] Requesting:`, url);
  }
  return url;
};
