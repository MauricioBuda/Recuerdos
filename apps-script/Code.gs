const CONFIG = {
  CARPETA_ID: "1Q3easLPMPOZhwZ3AU1s_G4HGHQgJozfm",
  USUARIOS_AUTORIZADOS: [
    "mauricio.ariel.buda@gmail.com",
    "wakeuprodiaz@gmail.com"
  ]
};

const ARCHIVO_DATOS = "datos_recuerdos.json";
const CARPETA_ARCHIVOS = "archivos_recuerdos";
const CARPETA_PORTADAS = "portadas_carpetas";
const MAX_ARCHIVO_BYTES = 200 * 1024 * 1024;
const MAX_VIEW_MEDIA_BYTES = 50 * 1024 * 1024;
const MAX_DIRECT_ARCHIVO_BYTES = 5 * 1024 * 1024;
const MAX_RESUMABLE_CHUNK_BYTES = 4 * 1024 * 1024;
const RESUMABLE_UPLOAD_STATE_PREFIX = "NR_UPLOAD_STATE_";
const RESUMABLE_UPLOAD_KEY_PREFIX = "NR_UPLOAD_KEY_";
const RESUMABLE_UPLOAD_TTL_MS = 6 * 24 * 60 * 60 * 1000;
const MAX_PORTADA_CARPETA_BYTES = 5 * 1024 * 1024;
const MAX_VOICE_NOTE_BYTES = 10 * 1024 * 1024;

// Copias semanales del índice JSON. No incluye archivos multimedia.
const CARPETA_COPIAS_SEGURIDAD = "copias_seguridad";
const PREFIJO_COPIA_SEGURIDAD = "datos_recuerdos_backup_";
const MAX_COPIAS_SEGURIDAD = 4;
const ZONA_HORARIA_COPIAS = "America/Argentina/Buenos_Aires";
// DriveApp.File.setContent admite hasta 10 MB por escritura.
const MAX_JSON_PARA_ROTACION_BYTES = 10 * 1024 * 1024;

// Para la aplicación local, doGet entrega el puente HtmlService dentro de un
// iframe. La página principal se comunica con él mediante postMessage, y el
// puente usa google.script.run para llamar a estas funciones del servidor.
function doGet(e) {
  if (e && e.parameter && e.parameter.bridge === "1") {
    return HtmlService.createHtmlOutputFromFile("Bridge")
      .setTitle("Puente privado de Nuestros recuerdos")
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  }

  return respuestaJson_({
    ok: true,
    mensaje: "Backend de Nuestros recuerdos activo.",
    puente: "Agregá ?bridge=1 para la comunicación desde la aplicación."
  });
}

function verificarUsuarioFirebase_(idToken) {
  if (!idToken || typeof idToken !== "string") {
    throw new Error("Falta el token de autenticación de Firebase.");
  }

  const apiKey = PropertiesService.getScriptProperties().getProperty("FIREBASE_API_KEY");
  if (!apiKey) {
    throw new Error("Falta configurar FIREBASE_API_KEY en las propiedades del script.");
  }

  const respuesta = UrlFetchApp.fetch(
    "https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" + encodeURIComponent(apiKey),
    {
      method: "post",
      contentType: "application/json",
      payload: JSON.stringify({ idToken: idToken }),
      muteHttpExceptions: true
    }
  );

  if (respuesta.getResponseCode() !== 200) {
    throw new Error("Firebase rechazó el token. Código HTTP: " + respuesta.getResponseCode());
  }

  const datos = JSON.parse(respuesta.getContentText());
  const usuario = datos.users && datos.users[0];
  if (!usuario || !usuario.email || !usuario.localId) {
    throw new Error("Firebase no devolvió los datos del usuario.");
  }

  const email = usuario.email.trim().toLowerCase();
  if (!CONFIG.USUARIOS_AUTORIZADOS.includes(email)) {
    throw new Error("La cuenta " + email + " no está autorizada.");
  }
  if (usuario.emailVerified !== true) {
    throw new Error("El correo electrónico no está verificado.");
  }

  return { uid: usuario.localId, email: email };
}

// Devuelve el estado persistente. No devuelve contenidos binarios de los
// archivos; esos se recuperan de forma individual cuando se muestran.
function apiGetData(idToken) {
  verificarUsuarioFirebase_(idToken);
  const datos = leerDatos_();
  return {
    folders: datos.folders.map(function (folder) {
      return {
        id: folder.id,
        title: String(folder.title || ""),
        createdAt: folder.createdAt || "",
        icon: String(folder.icon || "🖼️"),
        color: String(folder.color || ""),
        coverMemoryId: String(folder.coverMemoryId || ""),
        coverDriveFileId: String(folder.coverDriveFileId || ""),
        coverPositionX: normalizarPosicionPortada_(folder.coverPositionX, 50),
        coverPositionY: normalizarPosicionPortada_(folder.coverPositionY, 50),
        coverCollage: normalizarCollageCarpeta_(datos, folder.coverCollage, null)
      };
    }),
    memories: datos.memories.map(function (recuerdo) {
      return {
        id: recuerdo.id,
        driveFileId: recuerdo.driveFileId || "",
        fileName: recuerdo.fileName || "",
        fileType: recuerdo.fileType || "",
        optimizedDriveFileId: recuerdo.optimizedDriveFileId || "",
        optimizedFileName: recuerdo.optimizedFileName || "",
        optimizedFileType: recuerdo.optimizedFileType || "",
        mediaType: recuerdo.mediaType || "text",
        folderId: recuerdo.folderId || "",
        description: recuerdo.description || "",
        generalDescription: recuerdo.generalDescription || "",
        memoryDate: recuerdo.memoryDate || "",
        isFavorite: recuerdo.isFavorite === true,
        voiceNotes: Array.isArray(recuerdo.voiceNotes) ? recuerdo.voiceNotes.map(function (note) {
          return {
            id: String(note.id || ""),
            fileName: String(note.fileName || "Mensaje de voz"),
            fileType: String(note.fileType || "audio/webm"),
            size: Number(note.size || 0),
            durationMs: Number(note.durationMs || 0),
            createdAt: String(note.createdAt || ""),
            createdBy: String(note.createdBy || "")
          };
        }) : [],
        uploadedAt: recuerdo.uploadedAt || "",
        updatedAt: recuerdo.updatedAt || ""
      };
    })
  };
}

function normalizarPosicionPortada_(valor, valorPredeterminado) {
  if (valor === null || valor === undefined || String(valor).trim() === "") return valorPredeterminado;
  const numero = Number(valor);
  if (!Number.isFinite(numero)) return valorPredeterminado;
  return Math.max(0, Math.min(100, numero));
}

function normalizarCollageCarpeta_(datos, valor, carpetaExistente) {
  if (valor === undefined) {
    valor = carpetaExistente && carpetaExistente.coverCollage !== undefined
      ? carpetaExistente.coverCollage
      : null;
  }
  if (valor === null || valor === "") return null;
  if (!valor || typeof valor !== "object" || Array.isArray(valor) || Number(valor.version || 1) !== 1) {
    throw new Error("La información del collage no tiene un formato válido.");
  }
  if (!Array.isArray(valor.items) || valor.items.length < 2 || valor.items.length > 4) {
    throw new Error("El collage debe contener entre dos y cuatro fotografías.");
  }

  const vistos = {};
  const items = valor.items.map(function (item) {
    const memoryId = String(item && item.memoryId || "").trim();
    if (!memoryId || vistos[memoryId]) throw new Error("El collage contiene fotografías repetidas o inválidas.");
    vistos[memoryId] = true;
    const memory = datos.memories.find(function (recuerdo) { return recuerdo.id === memoryId; });
    if (!memory || (memory.mediaType || "") !== "image" || !memory.driveFileId) {
      throw new Error("Una de las fotografías del collage ya no está disponible.");
    }
    const zoom = Number(item.zoom);
    const offsetX = Number(item.offsetX);
    const offsetY = Number(item.offsetY);
    if (!Number.isFinite(zoom) || zoom < 1 || zoom > 4 ||
        !Number.isFinite(offsetX) || offsetX < 0 || offsetX > 1 ||
        !Number.isFinite(offsetY) || offsetY < 0 || offsetY > 1) {
      throw new Error("Uno de los encuadres del collage no es válido.");
    }
    return { memoryId: memoryId, zoom: zoom, offsetX: offsetX, offsetY: offsetY };
  });

  return { version: 1, items: items };
}

function normalizarAparienciaCarpeta_(datos, entrada, carpetaExistente) {
  entrada = entrada || {};
  const icon = String(entrada.icon || "🖼️").trim().slice(0, 16) || "🖼️";
  const color = String(entrada.color || "").trim();
  const coverMemoryId = String(entrada.coverMemoryId || "").trim();
  const coverDriveFileId = String(entrada.coverDriveFileId || "").trim();
  const posicionXAnterior = carpetaExistente && carpetaExistente.coverPositionX !== undefined
    ? carpetaExistente.coverPositionX
    : 50;
  const posicionYAnterior = carpetaExistente && carpetaExistente.coverPositionY !== undefined
    ? carpetaExistente.coverPositionY
    : 50;
  const coverPositionX = entrada.coverPositionX === undefined
    ? normalizarPosicionPortada_(posicionXAnterior, 50)
    : normalizarPosicionPortada_(entrada.coverPositionX, 50);
  const coverPositionY = entrada.coverPositionY === undefined
    ? normalizarPosicionPortada_(posicionYAnterior, 50)
    : normalizarPosicionPortada_(entrada.coverPositionY, 50);

  if (color && !/^#[0-9a-f]{6}$/i.test(color)) {
    throw new Error("El color de la carpeta no tiene un formato válido.");
  }
  if (coverMemoryId && coverDriveFileId) {
    throw new Error("La portada debe ser una fotografía guardada o una fotografía del dispositivo, no ambas.");
  }

  const coverCollage = normalizarCollageCarpeta_(datos, entrada.coverCollage, carpetaExistente);
  if (coverCollage && coverMemoryId) {
    throw new Error("Una portada no puede ser una fotografía individual y un collage al mismo tiempo.");
  }
  if (coverCollage && !coverDriveFileId && !entrada.coverFile) {
    throw new Error("No se encontró la imagen de portada correspondiente al collage.");
  }

  if (coverMemoryId) {
    const portada = datos.memories.find(function (recuerdo) { return recuerdo.id === coverMemoryId; });
    if (!portada || (portada.mediaType || "") !== "image" || !portada.driveFileId) {
      throw new Error("La fotografía elegida como portada ya no está disponible.");
    }
  }

  if (coverDriveFileId) {
    if (!carpetaExistente || String(carpetaExistente.coverDriveFileId || "") !== coverDriveFileId) {
      throw new Error("La portada personalizada no pertenece a esta carpeta.");
    }
    const archivo = DriveApp.getFileById(coverDriveFileId);
    if (!archivoDentroDeCarpeta_(archivo, obtenerCarpetaPortadas_().getId())) {
      throw new Error("La fotografía de portada no pertenece al almacenamiento de esta aplicación.");
    }
  }

  return {
    icon: icon,
    color: color,
    coverMemoryId: coverMemoryId,
    coverDriveFileId: coverDriveFileId,
    coverPositionX: coverPositionX,
    coverPositionY: coverPositionY,
    coverCollage: coverCollage
  };
}

function crearArchivoPortadaCarpeta_(entrada) {
  if (!entrada) return null;
  const nombre = normalizarNombreArchivo_(entrada.name || "portada.webp");
  const mimeType = String(entrada.mimeType || "").toLowerCase().slice(0, 100);
  const base64 = String(entrada.base64 || "");
  if (!nombre || !/^image\/(?:jpeg|png|webp)$/.test(mimeType)) {
    throw new Error("La portada debe ser una imagen JPEG, PNG o WebP.");
  }
  if (!base64 || base64.length > Math.ceil(MAX_PORTADA_CARPETA_BYTES * 4 / 3) + 16) {
    throw new Error("La imagen de portada está vacía o supera los 5 MB.");
  }
  const bytes = Utilities.base64Decode(base64);
  if (!bytes.length || bytes.length > MAX_PORTADA_CARPETA_BYTES) {
    throw new Error("La imagen de portada debe ocupar menos de 5 MB.");
  }
  return obtenerCarpetaPortadas_().createFile(Utilities.newBlob(bytes, mimeType, nombre));
}

function enviarPortadaCarpetaAlaPapeleraSiEsNuestra_(fileId) {
  if (!fileId) return;
  try {
    const file = DriveApp.getFileById(fileId);
    if (archivoDentroDeCarpeta_(file, obtenerCarpetaPortadas_().getId())) file.setTrashed(true);
  } catch (error) {
    console.warn("No se pudo enviar a la papelera una portada anterior:", fileId, error);
  }
}

function apiSaveFolder(idToken, entrada) {
  verificarUsuarioFirebase_(idToken);
  entrada = entrada || {};
  const title = String(entrada.title || "").trim();
  if (!title) throw new Error("La carpeta necesita un nombre.");
  if (title.length > 100) throw new Error("El nombre de la carpeta supera los 100 caracteres.");

  return conBloqueo_(function () {
    const datos = leerDatos_();
    const existe = datos.folders.some(function (folder) {
      return String(folder.title || "").toLowerCase() === title.toLowerCase();
    });
    if (existe) throw new Error("Ya existe una carpeta con ese nombre.");

    const apariencia = normalizarAparienciaCarpeta_(datos, entrada, null);
    let archivoPortada = null;
    try {
      archivoPortada = crearArchivoPortadaCarpeta_(entrada.coverFile);
      const folder = {
        id: String(entrada.id || Utilities.getUuid()),
        title: title,
        createdAt: new Date().toISOString(),
        icon: apariencia.icon,
        color: apariencia.color,
        coverMemoryId: apariencia.coverMemoryId,
        coverDriveFileId: archivoPortada ? archivoPortada.getId() : "",
        coverPositionX: apariencia.coverPositionX,
        coverPositionY: apariencia.coverPositionY,
        coverCollage: apariencia.coverCollage
      };
      datos.folders.push(folder);
      try {
        escribirDatos_(datos);
      } catch (error) {
        if (archivoPortada) archivoPortada.setTrashed(true);
        throw error;
      }
      return folder;
    } catch (error) {
      if (archivoPortada) {
        try { archivoPortada.setTrashed(true); } catch (_) { /* limpieza best effort */ }
      }
      throw error;
    }
  });
}

function apiUpdateFolder(idToken, entrada) {
  verificarUsuarioFirebase_(idToken);
  entrada = entrada || {};
  const id = String(entrada.id || "").trim();
  const title = String(entrada.title || "").trim();
  if (!id) throw new Error("Falta el identificador de la carpeta.");
  if (!title) throw new Error("El nombre de la carpeta no puede quedar vacío.");
  if (title.length > 100) throw new Error("El nombre de la carpeta supera los 100 caracteres.");

  return conBloqueo_(function () {
    const datos = leerDatos_();
    const folder = datos.folders.find(function (item) { return item.id === id; });
    if (!folder) throw new Error("La carpeta ya no existe.");
    const duplicada = datos.folders.some(function (item) {
      return item.id !== id && String(item.title || "").toLowerCase() === title.toLowerCase();
    });
    if (duplicada) throw new Error("Ya existe una carpeta con ese nombre.");

    const apariencia = normalizarAparienciaCarpeta_(datos, entrada, folder);
    const portadaAnteriorId = String(folder.coverDriveFileId || "");
    let archivoPortadaNuevo = null;
    try {
      archivoPortadaNuevo = crearArchivoPortadaCarpeta_(entrada.coverFile);
      folder.title = title;
      folder.icon = apariencia.icon;
      folder.color = apariencia.color;
      folder.coverMemoryId = apariencia.coverMemoryId;
      folder.coverDriveFileId = archivoPortadaNuevo
        ? archivoPortadaNuevo.getId()
        : apariencia.coverDriveFileId;
      folder.coverPositionX = apariencia.coverPositionX;
      folder.coverPositionY = apariencia.coverPositionY;
      folder.coverCollage = apariencia.coverCollage;
      folder.updatedAt = new Date().toISOString();
      try {
        escribirDatos_(datos);
      } catch (error) {
        if (archivoPortadaNuevo) archivoPortadaNuevo.setTrashed(true);
        throw error;
      }

      if (portadaAnteriorId && portadaAnteriorId !== folder.coverDriveFileId) {
        enviarPortadaCarpetaAlaPapeleraSiEsNuestra_(portadaAnteriorId);
      }
      return {
        id: folder.id,
        title: folder.title,
        createdAt: folder.createdAt || "",
        icon: folder.icon,
        color: folder.color,
        coverMemoryId: folder.coverMemoryId,
        coverDriveFileId: folder.coverDriveFileId,
        coverPositionX: folder.coverPositionX,
        coverPositionY: folder.coverPositionY,
        coverCollage: folder.coverCollage || null
      };
    } catch (error) {
      if (archivoPortadaNuevo) {
        try { archivoPortadaNuevo.setTrashed(true); } catch (_) { /* limpieza best effort */ }
      }
      throw error;
    }
  });
}

/**
 * Guarda el orden compartido de todas las carpetas.
 * El array folders del JSON conserva el orden y la compatibilidad con datos antiguos.
 * Se exige recibir exactamente el conjunto actual para evitar perder carpetas
 * creadas o eliminadas desde otro dispositivo mientras se editaba el orden.
 */
function apiReorderFolders(idToken, folderIds) {
  verificarUsuarioFirebase_(idToken);
  if (!Array.isArray(folderIds)) {
    throw new Error("La lista de carpetas enviada no es válida.");
  }

  const ids = folderIds.map(function (id) { return String(id || "").trim(); });
  if (ids.some(function (id) { return !id; })) {
    throw new Error("La lista contiene un identificador de carpeta vacío.");
  }
  if (new Set(ids).size !== ids.length) {
    throw new Error("La lista contiene carpetas repetidas.");
  }

  return conBloqueo_(function () {
    const datos = leerDatos_();
    const actuales = Array.isArray(datos.folders) ? datos.folders : [];
    if (ids.length !== actuales.length) {
      throw new Error("Las carpetas cambiaron en otro dispositivo. Recargá la página para actualizar la lista y volvé a ordenar.");
    }

    const porId = new Map(actuales.map(function (folder) { return [String(folder.id || ""), folder]; }));
    if (ids.some(function (id) { return !porId.has(id); })) {
      throw new Error("La lista ya no coincide con las carpetas actuales. Recargá la página para actualizar la lista y volvé a ordenar.");
    }

    datos.folders = ids.map(function (id) { return porId.get(id); });
    escribirDatos_(datos);
    return { ok: true, folderIds: ids };
  });
}

function apiRenameFolder(idToken, id, nombre) {
  verificarUsuarioFirebase_(idToken);
  id = String(id || "").trim();
  const title = String(nombre || "").trim();
  if (!id) throw new Error("Falta el identificador de la carpeta.");
  if (!title) throw new Error("El nombre de la carpeta no puede quedar vacío.");
  if (title.length > 100) throw new Error("El nombre de la carpeta supera los 100 caracteres.");

  return conBloqueo_(function () {
    const datos = leerDatos_();
    const folder = datos.folders.find(function (item) { return item.id === id; });
    if (!folder) throw new Error("La carpeta ya no existe.");
    const duplicada = datos.folders.some(function (item) {
      return item.id !== id && String(item.title || "").toLowerCase() === title.toLowerCase();
    });
    if (duplicada) throw new Error("Ya existe una carpeta con ese nombre.");
    folder.title = title;
    escribirDatos_(datos);
    return { id: folder.id, title: folder.title, createdAt: folder.createdAt || "" };
  });
}

function apiDeleteFolder(idToken, id) {
  verificarUsuarioFirebase_(idToken);
  id = String(id || "").trim();
  if (!id) throw new Error("Falta el identificador de la carpeta.");

  return conBloqueo_(function () {
    const datos = leerDatos_();
    const index = datos.folders.findIndex(function (item) { return item.id === id; });
    if (index < 0) throw new Error("La carpeta ya no existe.");

    const ahora = new Date().toISOString();
    const portadaCarpetaId = String(datos.folders[index].coverDriveFileId || "");
    let movedCount = 0;
    // Eliminar una carpeta nunca elimina recuerdos ni archivos originales de Drive.
    datos.memories.forEach(function (recuerdo) {
      if (recuerdo.folderId === id) {
        recuerdo.folderId = "";
        recuerdo.updatedAt = ahora;
        movedCount += 1;
      }
    });
    datos.folders.splice(index, 1);
    escribirDatos_(datos);
    if (portadaCarpetaId) enviarPortadaCarpetaAlaPapeleraSiEsNuestra_(portadaCarpetaId);
    return { ok: true, id: id, movedCount: movedCount, updatedAt: ahora };
  });
}

function apiSaveMemory(idToken, entrada) {
  verificarUsuarioFirebase_(idToken);
  entrada = entrada || {};

  const id = String(entrada.id || "").trim();
  const folderId = String(entrada.folderId || "");
  const description = String(entrada.description || "").trim();
  // null significa que un cliente antiguo no envió el campo: en edición se conserva.
  const generalDescription = entrada.generalDescription === undefined
    ? null
    : String(entrada.generalDescription || "").trim();
  const memoryDate = String(entrada.memoryDate || "");
  const idempotencyKey = String(entrada.idempotencyKey || "").trim();
  if (idempotencyKey.length > 120) throw new Error("El identificador de reintento no es válido.");
  if (entrada.isFavorite !== undefined && typeof entrada.isFavorite !== "boolean") {
    throw new Error("El estado de favorito debe ser verdadero o falso.");
  }
  if (!id) throw new Error("Falta el identificador del recuerdo.");
  if (description.length > 2000) throw new Error("La descripción individual supera los 2000 caracteres.");
  if (generalDescription !== null && generalDescription.length > 2000) throw new Error("La descripción general supera los 2000 caracteres.");

  const archivo = entrada.file || null;
  const uploadedDriveFileId = String(entrada.uploadedDriveFileId || "").trim();
  if (archivo && uploadedDriveFileId) throw new Error("La solicitud contiene dos archivos distintos. Volvé a intentar el guardado.");
  let blobNuevo = null;
  if (archivo) {
    const nombre = normalizarNombreArchivo_(archivo.name || "archivo");
    const mimeType = String(archivo.mimeType || "application/octet-stream").slice(0, 150);
    if (!nombre) throw new Error("El nombre del archivo no puede quedar vacío.");
    const base64 = String(archivo.base64 || "");
    if (!base64) throw new Error("El archivo llegó vacío.");
    if (Number(archivo.size || 0) > MAX_ARCHIVO_BYTES) {
      throw new Error("El archivo supera el límite de 200 MB por archivo.");
    }
    if (Number(archivo.size || 0) > MAX_DIRECT_ARCHIVO_BYTES || base64.length > Math.ceil(MAX_DIRECT_ARCHIVO_BYTES * 4 / 3) + 16) {
      throw new Error("El archivo debe enviarse mediante la carga por partes. No lo envíes en una sola solicitud.");
    }
    const bytes = Utilities.base64Decode(base64);
    if (bytes.length > MAX_DIRECT_ARCHIVO_BYTES) throw new Error("El envío directo supera los 5 MB permitidos. Usá la carga por partes.");
    blobNuevo = Utilities.newBlob(bytes, mimeType, nombre);
  }

  return conBloqueo_(function () {
    const datos = leerDatos_();
    const index = datos.memories.findIndex(function (recuerdo) { return recuerdo.id === id; });
    const existente = index >= 0 ? datos.memories[index] : null;

    // Idempotencia: si el servidor ya guardó este mismo intento pero la
    // respuesta no llegó al navegador, el reintento devuelve el registro
    // existente y nunca vuelve a crear otro archivo en Drive. Se comprueba
    // antes de validar la carpeta para permitir recuperar una respuesta
    // perdida aunque la carpeta se haya reorganizado después.
    if (existente && idempotencyKey && existente.lastUploadKey === idempotencyKey) {
      return existente;
    }

    if (folderId && !datos.folders.some(function (folder) { return folder.id === folderId; })) {
      throw new Error("La carpeta seleccionada ya no existe. Actualizá la aplicación.");
    }

    if (entrada.isEdit === true && !existente) throw new Error("El recuerdo a editar no existe.");
    if (existente && entrada.isEdit !== true) throw new Error("El identificador del recuerdo ya existe.");

    let nuevoFileId = existente ? (existente.driveFileId || "") : "";
    let nuevoNombre = existente ? (existente.fileName || "") : "";
    let nuevoTipo = existente ? (existente.fileType || "") : "";
    let nuevoOptimizedFileId = existente ? (existente.optimizedDriveFileId || "") : "";
    let nuevoOptimizedFileName = existente ? (existente.optimizedFileName || "") : "";
    let nuevoOptimizedFileType = existente ? (existente.optimizedFileType || "") : "";
    let mediaType = existente ? (existente.mediaType || "text") : "text";
    let archivoNuevoDrive = null;
    let archivoDriveRenombrado = null;
    let nombreAnteriorDrive = "";

    if (uploadedDriveFileId) {
      const uploaded = DriveApp.getFileById(uploadedDriveFileId);
      const carpetaArchivos = obtenerCarpetaArchivos_();
      if (uploaded.isTrashed() || !archivoDentroDeCarpeta_(uploaded, carpetaArchivos.getId())) {
        throw new Error("El archivo transferido no pertenece al almacenamiento autorizado de Nuestros recuerdos.");
      }
      archivoNuevoDrive = uploaded;
      nuevoFileId = uploaded.getId();
      nuevoNombre = uploaded.getName();
      nuevoTipo = uploaded.getMimeType() || "application/octet-stream";
      nuevoOptimizedFileId = "";
      nuevoOptimizedFileName = "";
      nuevoOptimizedFileType = "";
      if (nuevoTipo.indexOf("image/") === 0) mediaType = "image";
      else if (nuevoTipo.indexOf("video/") === 0) mediaType = "video";
      else if (nuevoTipo.indexOf("audio/") === 0) mediaType = "audio";
      else mediaType = "file";
    } else if (blobNuevo) {
      const carpeta = obtenerCarpetaArchivos_();
      archivoNuevoDrive = carpeta.createFile(blobNuevo);
      nuevoFileId = archivoNuevoDrive.getId();
      nuevoNombre = blobNuevo.getName();
      nuevoTipo = blobNuevo.getContentType();
      // Una nueva imagen reemplaza también cualquier versión optimizada anterior.
      nuevoOptimizedFileId = "";
      nuevoOptimizedFileName = "";
      nuevoOptimizedFileType = "";
      if (nuevoTipo.indexOf("image/") === 0) mediaType = "image";
      else if (nuevoTipo.indexOf("video/") === 0) mediaType = "video";
      else if (nuevoTipo.indexOf("audio/") === 0) mediaType = "audio";
      else mediaType = "file";
    } else if (!existente) {
      mediaType = "text";
    }

    if (existente && !blobNuevo && !uploadedDriveFileId && entrada.fileName !== undefined && existente.driveFileId) {
      const nombreSolicitado = normalizarNombreArchivo_(entrada.fileName);
      if (!nombreSolicitado) throw new Error("El nombre del archivo no puede quedar vacío.");

      const archivoDrive = DriveApp.getFileById(existente.driveFileId);
      const carpetaArchivos = obtenerCarpetaArchivos_();
      if (!archivoDentroDeCarpeta_(archivoDrive, carpetaArchivos.getId())) {
        throw new Error("El archivo no pertenece a la carpeta de almacenamiento de esta aplicación.");
      }

      nombreAnteriorDrive = archivoDrive.getName();
      if (nombreSolicitado !== nombreAnteriorDrive) {
        archivoDrive.setName(nombreSolicitado);
        archivoDriveRenombrado = archivoDrive;
      }
      nuevoNombre = nombreSolicitado;
    }

    const ahora = new Date().toISOString();
    const recuerdo = {
      id: id,
      driveFileId: nuevoFileId,
      fileName: nuevoNombre,
      fileType: nuevoTipo,
      optimizedDriveFileId: nuevoOptimizedFileId,
      optimizedFileName: nuevoOptimizedFileName,
      optimizedFileType: nuevoOptimizedFileType,
      mediaType: mediaType,
      folderId: folderId,
      description: description,
      generalDescription: generalDescription === null
        ? (existente ? (existente.generalDescription || "") : "")
        : generalDescription,
      memoryDate: memoryDate,
      isFavorite: entrada.isFavorite === undefined
        ? Boolean(existente && existente.isFavorite === true)
        : entrada.isFavorite,
      voiceNotes: existente && Array.isArray(existente.voiceNotes) ? existente.voiceNotes : [],
      lastUploadKey: idempotencyKey || (existente ? String(existente.lastUploadKey || "") : ""),
      uploadedAt: existente ? existente.uploadedAt : ahora,
      updatedAt: ahora
    };

    try {
      if (existente) datos.memories[index] = recuerdo;
      else datos.memories.unshift(recuerdo);
      escribirDatos_(datos);
    } catch (error) {
      if (archivoNuevoDrive) archivoNuevoDrive.setTrashed(true);
      if (archivoDriveRenombrado) {
        try {
          archivoDriveRenombrado.setName(nombreAnteriorDrive);
        } catch (rollbackError) {
          console.error("No se pudo revertir el nombre del archivo en Drive:", rollbackError);
        }
      }
      throw error;
    }

    if (existente && (blobNuevo || uploadedDriveFileId) && existente.driveFileId && existente.driveFileId !== nuevoFileId) {
      enviarArchivoAlaPapeleraSiEsNuestro_(existente.driveFileId);
      if (existente.optimizedDriveFileId) {
        enviarArchivoAlaPapeleraSiEsNuestro_(existente.optimizedDriveFileId);
      }
    }
    return recuerdo;
  });
}


// ---------- Carga reanudable por fragmentos mediante Google Drive API v3 ----------
function hashClaveSubida_(clave) {
  const digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(clave || ""));
  return Utilities.base64EncodeWebSafe(digest).replace(/=+$/g, "").slice(0, 40);
}

function clavePropiedadSubida_(clave) {
  return RESUMABLE_UPLOAD_KEY_PREFIX + hashClaveSubida_(clave);
}

function claveEstadoSubida_(uploadId) {
  return RESUMABLE_UPLOAD_STATE_PREFIX + String(uploadId || "");
}

function leerEstadoSubida_(uploadId) {
  const raw = PropertiesService.getScriptProperties().getProperty(claveEstadoSubida_(uploadId));
  if (!raw) return null;
  try { return JSON.parse(raw); } catch (_) { return null; }
}

function guardarEstadoSubida_(state) {
  PropertiesService.getScriptProperties().setProperty(claveEstadoSubida_(state.uploadId), JSON.stringify(state));
}

function obtenerHeaderRespuesta_(response, headerName) {
  const headers = response.getAllHeaders ? response.getAllHeaders() : {};
  const wanted = String(headerName || "").toLowerCase();
  const key = Object.keys(headers || {}).find(function (candidate) {
    return candidate.toLowerCase() === wanted;
  });
  return key ? String(headers[key] || "") : "";
}

function extraerSiguienteByte_(response, fallback) {
  const range = obtenerHeaderRespuesta_(response, "Range");
  const match = range.match(/bytes=0-(\d+)/i);
  return match ? Number(match[1]) + 1 : fallback;
}

function completarEstadoSubidaDesdeRespuesta_(state, response) {
  const code = response.getResponseCode();
  // Drive puede devolver una URL de sesión renovada durante la transferencia.
  // Si lo hace, la persistimos antes de continuar con el próximo fragmento.
  const refreshedSessionUrl = obtenerHeaderRespuesta_(response, "Location");
  if (refreshedSessionUrl) state.sessionUrl = refreshedSessionUrl;
  if (code === 308) {
    state.nextByte = extraerSiguienteByte_(response, state.nextByte || 0);
    state.updatedAt = new Date().toISOString();
    guardarEstadoSubida_(state);
    return { complete: false, nextByte: state.nextByte, totalBytes: state.totalBytes };
  }
  if (code === 200 || code === 201) {
    let metadata = {};
    const body = response.getContentText() || "{}";
    try { metadata = JSON.parse(body); } catch (_) { metadata = {}; }
    if (!metadata.id) throw new Error("Google Drive terminó la transferencia pero no devolvió el identificador del archivo.");
    state.status = "complete";
    state.driveFileId = String(metadata.id);
    state.fileName = String(metadata.name || state.fileName);
    state.fileType = String(metadata.mimeType || state.mimeType);
    state.nextByte = state.totalBytes;
    state.completedAt = new Date().toISOString();
    state.updatedAt = state.completedAt;
    guardarEstadoSubida_(state);
    return { complete: true, nextByte: state.totalBytes, totalBytes: state.totalBytes, driveFileId: state.driveFileId };
  }
  if (code === 404 || code === 410) {
    state.status = "expired";
    state.updatedAt = new Date().toISOString();
    guardarEstadoSubida_(state);
    throw new Error("La sesión de carga de Google Drive venció. Volvé a intentar el archivo para iniciar una transferencia nueva.");
  }
  if (code >= 400 && code < 500 && code !== 429) {
    // Drive indica que una respuesta 4xx distinta de rate limit requiere
    // iniciar una sesión nueva. La marcamos para que el próximo reintento
    // no quede atado a una sesión que ya fue rechazada.
    state.status = "expired";
    state.updatedAt = new Date().toISOString();
    guardarEstadoSubida_(state);
    throw new Error("Google Drive rechazó esta sesión de transferencia (HTTP " + code + "). Al reintentar se iniciará una sesión nueva; el recuerdo no se marcará como guardado hasta completar la transferencia.");
  }
  throw new Error("Google Drive rechazó un fragmento de la carga. Código HTTP: " + code + ". Revisá la conexión y reintentá el archivo.");
}

// UrlFetchApp calcula Content-Length a partir de payload. No agregarlo manualmente
// en headers: Apps Script rechaza ese encabezado con Header:Content-Length.
function consultarEstadoSubidaDrive_(state) {
  if (state.status === "complete" || state.status === "committed") {
    return { complete: true, nextByte: state.totalBytes, totalBytes: state.totalBytes, driveFileId: state.driveFileId };
  }
  const response = UrlFetchApp.fetch(state.sessionUrl, {
    method: "put",
    contentType: "application/octet-stream",
    payload: "",
    headers: {
      Authorization: "Bearer " + ScriptApp.getOAuthToken(),
      "Content-Range": "bytes */" + state.totalBytes
    },
    muteHttpExceptions: true,
    followRedirects: false
  });
  return completarEstadoSubidaDesdeRespuesta_(state, response);
}

function limpiarSubidasReanudablesAntiguas_() {
  const properties = PropertiesService.getScriptProperties();
  const all = properties.getProperties();
  const now = Date.now();
  Object.keys(all).forEach(function (key) {
    if (key.indexOf(RESUMABLE_UPLOAD_STATE_PREFIX) !== 0) return;
    let state;
    try { state = JSON.parse(all[key]); } catch (_) { properties.deleteProperty(key); return; }
    const created = Date.parse(state.createdAt || "") || 0;
    if (created && now - created > RESUMABLE_UPLOAD_TTL_MS) {
      properties.deleteProperty(key);
      if (state.idempotencyKey) properties.deleteProperty(clavePropiedadSubida_(state.idempotencyKey));
    }
  });
}

function apiBeginMemoryUpload(idToken, entrada) {
  const usuario = verificarUsuarioFirebase_(idToken);
  entrada = entrada || {};
  const id = String(entrada.id || "").trim();
  const idempotencyKey = String(entrada.idempotencyKey || "").trim();
  const fileName = normalizarNombreArchivo_(entrada.fileName || "archivo");
  const mimeType = String(entrada.mimeType || "application/octet-stream").slice(0, 150);
  const totalBytes = Number(entrada.size || entrada.totalBytes || 0);
  const folderId = String(entrada.folderId || "");
  if (!id || !idempotencyKey || idempotencyKey.length > 120) throw new Error("No se pudo identificar esta subida. Volvé a intentar el archivo.");
  if (!fileName) throw new Error("El nombre del archivo no puede quedar vacío.");
  if (!Number.isSafeInteger(totalBytes) || totalBytes <= 0) throw new Error("El archivo está vacío o tiene un tamaño inválido.");
  if (totalBytes > MAX_ARCHIVO_BYTES) throw new Error("El archivo supera el límite de 200 MB por archivo.");

  const datos = leerDatos_();
  const existingMemory = datos.memories.find(function (item) { return item.id === id; });
  if (existingMemory && existingMemory.lastUploadKey === idempotencyKey) {
    return { alreadySaved: true, memory: existingMemory, complete: true, nextByte: totalBytes, totalBytes: totalBytes };
  }
  if (folderId && !datos.folders.some(function (folder) { return folder.id === folderId; })) {
    throw new Error("La carpeta seleccionada ya no existe. Actualizá la aplicación.");
  }

  const properties = PropertiesService.getScriptProperties();
  const mappingKey = clavePropiedadSubida_(idempotencyKey);
  const mappedId = properties.getProperty(mappingKey);
  if (mappedId) {
    const previous = leerEstadoSubida_(mappedId);
    if (previous && previous.ownerUid === usuario.uid && previous.memoryId === id && previous.totalBytes === totalBytes && previous.fileName === fileName && previous.mimeType === mimeType && previous.folderId === folderId) {
      if (previous.status === "expired" || previous.status === "rolledback" || (Date.now() - (Date.parse(previous.createdAt || "") || 0)) > RESUMABLE_UPLOAD_TTL_MS) {
        properties.deleteProperty(claveEstadoSubida_(mappedId));
        properties.deleteProperty(mappingKey);
      } else {
        if (previous.status === "uploading") {
          const status = consultarEstadoSubidaDrive_(previous);
          return { uploadId: previous.uploadId, nextByte: status.nextByte, totalBytes: totalBytes, complete: status.complete, driveFileId: status.driveFileId || "" };
        }
        return { uploadId: previous.uploadId, nextByte: previous.nextByte || totalBytes, totalBytes: totalBytes, complete: previous.status === "complete" || previous.status === "committed", driveFileId: previous.driveFileId || "" };
      }
    }
  }

  limpiarSubidasReanudablesAntiguas_();
  const carpetaArchivos = obtenerCarpetaArchivos_();
  const metadata = {
    name: fileName,
    mimeType: mimeType,
    parents: [carpetaArchivos.getId()],
    appProperties: { nuestrosRecuerdosMemoryId: id, nuestrosRecuerdosUploadKey: hashClaveSubida_(idempotencyKey) }
  };
  const response = UrlFetchApp.fetch("https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id,name,mimeType,size", {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify(metadata),
    headers: {
      Authorization: "Bearer " + ScriptApp.getOAuthToken(),
      "X-Upload-Content-Type": mimeType,
      "X-Upload-Content-Length": String(totalBytes)
    },
    muteHttpExceptions: true,
    followRedirects: false
  });
  const code = response.getResponseCode();
  if (code < 200 || code >= 300) {
    throw new Error("Google Drive no pudo iniciar la transferencia reanudable. Código HTTP: " + code + ". Revisá los permisos y volvé a intentar.");
  }
  const sessionUrl = obtenerHeaderRespuesta_(response, "Location");
  if (!sessionUrl) throw new Error("Google Drive no devolvió la dirección de la sesión de carga. Volvé a intentar.");

  const uploadId = Utilities.getUuid();
  const now = new Date().toISOString();
  const state = {
    uploadId: uploadId,
    ownerUid: usuario.uid,
    memoryId: id,
    idempotencyKey: idempotencyKey,
    folderId: folderId,
    fileName: fileName,
    mimeType: mimeType,
    totalBytes: totalBytes,
    nextByte: 0,
    sessionUrl: sessionUrl,
    status: "uploading",
    createdAt: now,
    updatedAt: now
  };
  guardarEstadoSubida_(state);
  properties.setProperty(mappingKey, uploadId);
  return { uploadId: uploadId, nextByte: 0, totalBytes: totalBytes, complete: false, chunkBytes: MAX_RESUMABLE_CHUNK_BYTES };
}

// El tamaño del cuerpo lo calcula UrlFetchApp desde el Blob de payload;
// Content-Length no debe establecerse manualmente en headers.
function apiUploadMemoryChunk(idToken, entrada) {
  const usuario = verificarUsuarioFirebase_(idToken);
  entrada = entrada || {};
  const uploadId = String(entrada.uploadId || "");
  const state = leerEstadoSubida_(uploadId);
  if (!state || state.ownerUid !== usuario.uid) throw new Error("La sesión de carga ya no está disponible. Volvé a iniciar la subida del archivo.");
  if (state.status === "complete" || state.status === "committed") {
    return { complete: true, nextByte: state.totalBytes, totalBytes: state.totalBytes, driveFileId: state.driveFileId };
  }
  const start = Number(entrada.start);
  const end = Number(entrada.end);
  const total = Number(entrada.totalBytes);
  const base64 = String(entrada.base64 || "");
  if (total !== state.totalBytes || !Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start < 0 || end < start || end >= total) {
    throw new Error("El fragmento recibido no corresponde a esta transferencia. Volvé a intentar el archivo.");
  }
  if (start !== state.nextByte) {
    return { complete: false, nextByte: state.nextByte, totalBytes: state.totalBytes, outOfSync: true };
  }
  if (!base64) throw new Error("El fragmento llegó vacío. Volvé a intentar esta parte.");
  const bytes = Utilities.base64Decode(base64);
  if (bytes.length !== end - start + 1 || bytes.length > MAX_RESUMABLE_CHUNK_BYTES) {
    throw new Error("El tamaño del fragmento no coincide con el archivo. Volvé a intentar la transferencia.");
  }
  const isLast = end + 1 === total;
  if (!isLast && bytes.length % (256 * 1024) !== 0) {
    throw new Error("El fragmento no respeta el tamaño requerido por Google Drive. Volvé a intentar.");
  }

  const response = UrlFetchApp.fetch(state.sessionUrl, {
    method: "put",
    contentType: state.mimeType,
    payload: Utilities.newBlob(bytes, state.mimeType, state.fileName),
    headers: {
      Authorization: "Bearer " + ScriptApp.getOAuthToken(),
      "Content-Range": "bytes " + start + "-" + end + "/" + total
    },
    muteHttpExceptions: true,
    followRedirects: false
  });
  return completarEstadoSubidaDesdeRespuesta_(state, response);
}

function apiGetMemoryUploadStatus(idToken, uploadId) {
  const usuario = verificarUsuarioFirebase_(idToken);
  uploadId = String(uploadId || "");
  const state = leerEstadoSubida_(uploadId);
  if (!state || state.ownerUid !== usuario.uid) throw new Error("No encontramos la sesión de carga. Volvé a intentar el archivo.");
  if (state.status === "committed" || state.status === "complete") {
    return { complete: true, nextByte: state.totalBytes, totalBytes: state.totalBytes, driveFileId: state.driveFileId || "", status: state.status };
  }
  const result = consultarEstadoSubidaDrive_(state);
  return Object.assign(result, { status: state.status });
}

function apiCommitMemoryUpload(idToken, entrada) {
  const usuario = verificarUsuarioFirebase_(idToken);
  entrada = entrada || {};
  const uploadId = String(entrada.uploadId || "");
  const state = leerEstadoSubida_(uploadId);
  if (!state || state.ownerUid !== usuario.uid) {
    const datos = leerDatos_();
    const existing = datos.memories.find(function (item) {
      return item.id === String(entrada.id || "") && item.lastUploadKey === String(entrada.idempotencyKey || "");
    });
    if (existing) return existing;
    throw new Error("No encontramos la transferencia terminada. Volvé a consultar el archivo antes de repetir la subida.");
  }
  if (state.status === "uploading") consultarEstadoSubidaDrive_(state);
  if (state.status !== "complete" && state.status !== "committed") {
    throw new Error("Todavía falta recibir una parte del archivo. La transferencia no se guardó.");
  }

  let saved;
  try {
    saved = apiSaveMemory(idToken, {
      id: state.memoryId,
      idempotencyKey: state.idempotencyKey,
      folderId: state.folderId,
      description: String(entrada.description || ""),
      generalDescription: entrada.generalDescription === undefined ? "" : String(entrada.generalDescription || ""),
      memoryDate: String(entrada.memoryDate || ""),
      isEdit: entrada.isEdit === true,
      isFavorite: entrada.isFavorite,
      uploadedDriveFileId: state.driveFileId,
      fileName: state.fileName
    });
  } catch (error) {
    // apiSaveMemory puede mover a papelera un original recién transferido
    // si falla la escritura del JSON. En ese caso se descarta esta sesión
    // para que el próximo intento inicie una transferencia limpia.
    try {
      const uploaded = DriveApp.getFileById(state.driveFileId);
      if (uploaded.isTrashed()) {
        state.status = "rolledback";
        state.updatedAt = new Date().toISOString();
        guardarEstadoSubida_(state);
      }
    } catch (rollbackCheckError) {
      console.warn("No se pudo comprobar el estado del archivo tras un fallo de guardado:", rollbackCheckError);
    }
    throw error;
  }

  // El registro ya contiene lastUploadKey, por lo que un reintento posterior
  // puede reconocerlo aunque eliminemos las propiedades temporales de sesión.
  const properties = PropertiesService.getScriptProperties();
  properties.deleteProperty(claveEstadoSubida_(uploadId));
  properties.deleteProperty(clavePropiedadSubida_(state.idempotencyKey));
  return saved;
}

function apiAddVoiceNote(idToken, entrada) {
  const usuario = verificarUsuarioFirebase_(idToken);
  entrada = entrada || {};
  const memoryId = String(entrada.memoryId || "").trim();
  const noteId = String(entrada.noteId || Utilities.getUuid()).trim();
  const fileName = normalizarNombreArchivo_(entrada.fileName || "mensaje-de-voz.webm");
  const mimeType = String(entrada.mimeType || "audio/webm").slice(0, 150);
  const base64 = String(entrada.base64 || "");
  const durationMs = Math.max(0, Math.min(180000, Number(entrada.durationMs || 0)));
  if (!memoryId) throw new Error("No se identificó la fotografía a la que pertenece el mensaje.");
  if (!noteId || noteId.length > 128) throw new Error("El identificador del mensaje de voz no es válido.");
  if (!fileName || !base64) throw new Error("La grabación llegó vacía o sin nombre.");
  if (mimeType.indexOf("audio/") !== 0) throw new Error("El archivo del mensaje no tiene un formato de audio válido.");
  if (base64.length > Math.ceil(MAX_VOICE_NOTE_BYTES * 4 / 3) + 16) {
    throw new Error("El mensaje de voz supera el límite de 10 MB.");
  }
  const bytes = Utilities.base64Decode(base64);
  if (!bytes.length || bytes.length > MAX_VOICE_NOTE_BYTES) throw new Error("El mensaje de voz está vacío o supera el límite de 10 MB.");
  const blob = Utilities.newBlob(bytes, mimeType, fileName);

  return conBloqueo_(function () {
    const datos = leerDatos_();
    const recuerdo = datos.memories.find(function (item) { return item.id === memoryId; });
    if (!recuerdo || (recuerdo.mediaType || "") !== "image" || !recuerdo.driveFileId) {
      throw new Error("La fotografía ya no está disponible para asociarle un mensaje de voz.");
    }
    if (!Array.isArray(recuerdo.voiceNotes)) recuerdo.voiceNotes = [];
    const existente = recuerdo.voiceNotes.find(function (item) { return item.id === noteId; });
    if (existente) {
      return {
        id: existente.id,
        fileName: existente.fileName,
        fileType: existente.fileType,
        size: Number(existente.size || 0),
        durationMs: Number(existente.durationMs || 0),
        createdAt: existente.createdAt || "",
        createdBy: existente.createdBy || usuario.email
      };
    }
    const carpetaArchivos = obtenerCarpetaArchivos_();
    const audioDrive = carpetaArchivos.createFile(blob);
    const note = {
      id: noteId,
      driveFileId: audioDrive.getId(),
      fileName: fileName,
      fileType: audioDrive.getMimeType() || mimeType,
      size: bytes.length,
      durationMs: durationMs,
      createdAt: new Date().toISOString(),
      createdBy: usuario.email
    };
    recuerdo.voiceNotes.push(note);
    recuerdo.updatedAt = new Date().toISOString();
    try {
      escribirDatos_(datos);
    } catch (error) {
      audioDrive.setTrashed(true);
      throw error;
    }
    return {
      id: note.id,
      fileName: note.fileName,
      fileType: note.fileType,
      size: note.size,
      durationMs: note.durationMs,
      createdAt: note.createdAt,
      createdBy: note.createdBy
    };
  });
}

function apiGetVoiceNote(idToken, entrada) {
  verificarUsuarioFirebase_(idToken);
  entrada = entrada || {};
  const memoryId = String(entrada.memoryId || "").trim();
  const noteId = String(entrada.noteId || "").trim();
  if (!memoryId || !noteId) throw new Error("Falta identificar el mensaje de voz.");
  const datos = leerDatos_();
  const recuerdo = datos.memories.find(function (item) { return item.id === memoryId; });
  const note = recuerdo && Array.isArray(recuerdo.voiceNotes)
    ? recuerdo.voiceNotes.find(function (item) { return item.id === noteId; })
    : null;
  if (!note || !note.driveFileId) throw new Error("Este mensaje de voz ya no está disponible.");
  const file = DriveApp.getFileById(note.driveFileId);
  if (file.isTrashed() || !archivoDentroDeCarpeta_(file, obtenerCarpetaArchivos_().getId())) {
    throw new Error("El mensaje de voz no pertenece al almacenamiento autorizado de esta aplicación.");
  }
  const blob = file.getBlob();
  const bytes = blob.getBytes();
  if (bytes.length > MAX_VOICE_NOTE_BYTES) throw new Error("El mensaje de voz supera el límite actual de reproducción.");
  return {
    dataUrl: "data:" + (blob.getContentType() || "audio/webm") + ";base64," + Utilities.base64Encode(bytes),
    fileName: file.getName(),
    fileType: blob.getContentType() || "audio/webm",
    size: bytes.length
  };
}

function apiDeleteVoiceNote(idToken, entrada) {
  verificarUsuarioFirebase_(idToken);
  entrada = entrada || {};
  const memoryId = String(entrada.memoryId || "").trim();
  const noteId = String(entrada.noteId || "").trim();
  if (!memoryId || !noteId) throw new Error("Falta identificar el mensaje de voz.");
  return conBloqueo_(function () {
    const datos = leerDatos_();
    const recuerdo = datos.memories.find(function (item) { return item.id === memoryId; });
    if (!recuerdo || !Array.isArray(recuerdo.voiceNotes)) throw new Error("No encontramos ese mensaje de voz.");
    const index = recuerdo.voiceNotes.findIndex(function (item) { return item.id === noteId; });
    if (index < 0) return { ok: true, alreadyDeleted: true };
    const note = recuerdo.voiceNotes[index];
    recuerdo.voiceNotes.splice(index, 1);
    recuerdo.updatedAt = new Date().toISOString();
    escribirDatos_(datos);
    if (note.driveFileId) enviarArchivoAlaPapeleraSiEsNuestro_(note.driveFileId);
    return { ok: true, id: noteId };
  });
}

function apiSetMemoryFavorite(idToken, id, isFavorite) {
  verificarUsuarioFirebase_(idToken);
  id = String(id || "").trim();
  if (!id) throw new Error("Falta el identificador del recuerdo.");
  if (typeof isFavorite !== "boolean") {
    throw new Error("El estado de favorito debe ser verdadero o falso.");
  }

  return conBloqueo_(function () {
    const datos = leerDatos_();
    const recuerdo = datos.memories.find(function (item) { return item.id === id; });
    if (!recuerdo) throw new Error("El recuerdo ya no existe.");

    recuerdo.isFavorite = isFavorite;
    escribirDatos_(datos);
    return { id: recuerdo.id, isFavorite: recuerdo.isFavorite === true };
  });
}

function apiMoveMemory(idToken, id, folderId) {
  verificarUsuarioFirebase_(idToken);
  id = String(id || "");
  folderId = String(folderId || "");
  return conBloqueo_(function () {
    const datos = leerDatos_();
    const recuerdo = datos.memories.find(function (item) { return item.id === id; });
    if (!recuerdo) throw new Error("El recuerdo ya no existe.");
    if (folderId && !datos.folders.some(function (folder) { return folder.id === folderId; })) {
      throw new Error("La carpeta seleccionada no existe.");
    }
    recuerdo.folderId = folderId;
    recuerdo.updatedAt = new Date().toISOString();
    escribirDatos_(datos);
    return { id: recuerdo.id, folderId: recuerdo.folderId, updatedAt: recuerdo.updatedAt };
  });
}

function apiDeleteMemory(idToken, id) {
  verificarUsuarioFirebase_(idToken);
  id = String(id || "");
  return conBloqueo_(function () {
    const datos = leerDatos_();
    const index = datos.memories.findIndex(function (item) { return item.id === id; });
    if (index < 0) return { ok: true, id: id, alreadyDeleted: true };
    const recuerdo = datos.memories[index];
    datos.memories.splice(index, 1);
    datos.folders.forEach(function (folder) {
      if (folder.coverMemoryId === id) folder.coverMemoryId = "";
      if (folder.coverCollage && Array.isArray(folder.coverCollage.items) &&
          folder.coverCollage.items.some(function (item) { return item && item.memoryId === id; })) {
        folder.coverCollage = null;
      }
    });
    escribirDatos_(datos);
    if (recuerdo.driveFileId) enviarArchivoAlaPapeleraSiEsNuestro_(recuerdo.driveFileId);
    if (recuerdo.optimizedDriveFileId) enviarArchivoAlaPapeleraSiEsNuestro_(recuerdo.optimizedDriveFileId);
    if (Array.isArray(recuerdo.voiceNotes)) {
      recuerdo.voiceNotes.forEach(function (note) {
        if (note && note.driveFileId) enviarArchivoAlaPapeleraSiEsNuestro_(note.driveFileId);
      });
    }
    return { ok: true, id: id };
  });
}

function apiGetFolderCover(idToken, folderId) {
  verificarUsuarioFirebase_(idToken);
  folderId = String(folderId || "").trim();
  if (!folderId) throw new Error("Falta identificar la carpeta.");

  const datos = leerDatos_();
  const folder = datos.folders.find(function (item) { return item.id === folderId; });
  if (!folder || !folder.coverDriveFileId) throw new Error("La carpeta no tiene una portada personalizada.");

  const file = DriveApp.getFileById(folder.coverDriveFileId);
  if (!archivoDentroDeCarpeta_(file, obtenerCarpetaPortadas_().getId())) {
    throw new Error("La portada no pertenece al almacenamiento de esta aplicación.");
  }
  const blob = file.getBlob();
  const bytes = blob.getBytes();
  if (bytes.length > MAX_PORTADA_CARPETA_BYTES) throw new Error("La portada supera el límite de visualización de 5 MB.");
  return {
    dataUrl: "data:" + (blob.getContentType() || "image/webp") + ";base64," + Utilities.base64Encode(bytes),
    size: bytes.length
  };
}

function apiGetMedia(idToken, fileId) {
  verificarUsuarioFirebase_(idToken);
  fileId = String(fileId || "");
  if (!fileId) throw new Error("Falta el identificador del archivo.");

  const datos = leerDatos_();
  const referenciaValida = datos.memories.some(function (recuerdo) { return recuerdo.driveFileId === fileId; });
  if (!referenciaValida) throw new Error("El archivo no está asociado a un recuerdo autorizado.");

  const file = DriveApp.getFileById(fileId);
  const carpeta = obtenerCarpetaArchivos_();
  if (!archivoDentroDeCarpeta_(file, carpeta.getId())) {
    throw new Error("El archivo no pertenece a la carpeta de almacenamiento de esta aplicación.");
  }
  const blob = file.getBlob();
  const bytes = blob.getBytes();
  if (bytes.length > MAX_VIEW_MEDIA_BYTES) {
    throw new Error("Este archivo supera el límite actual de visualización de 50 MB. Para verlo, necesitás una versión más liviana.");
  }
  return {
    dataUrl: "data:" + (blob.getContentType() || "application/octet-stream") + ";base64," + Utilities.base64Encode(bytes)
  };
}

// Devuelve metadatos sin transferir el contenido completo del archivo.
// La autorización se vuelve a comprobar en cada solicitud del navegador.
function apiGetMemoryMediaInfo(idToken, fileId) {
  verificarUsuarioFirebase_(idToken);
  fileId = String(fileId || "").trim();
  if (!fileId) throw new Error("Falta el identificador del archivo.");

  const datos = leerDatos_();
  const recuerdo = datos.memories.find(function (item) { return item.driveFileId === fileId; });
  if (!recuerdo) throw new Error("El archivo no está asociado a un recuerdo autorizado.");

  const file = DriveApp.getFileById(fileId);
  const carpeta = obtenerCarpetaArchivos_();
  if (file.isTrashed() || !archivoDentroDeCarpeta_(file, carpeta.getId())) {
    throw new Error("El archivo no pertenece a la carpeta de almacenamiento de esta aplicación.");
  }

  const size = Number(file.getSize() || 0);
  if (!Number.isSafeInteger(size) || size <= 0) throw new Error("Google Drive devolvió un tamaño inválido para este archivo.");
  if (size > MAX_ARCHIVO_BYTES) throw new Error("El archivo supera el límite de 200 MB que maneja Nuestros recuerdos.");

  return {
    fileId: file.getId(),
    fileName: file.getName(),
    mimeType: file.getMimeType() || recuerdo.fileType || "application/octet-stream",
    size: size,
    mediaType: recuerdo.mediaType || "file"
  };
}

// Descarga un rango de bytes del archivo original. La respuesta es pequeña
// (hasta 4 MiB) para no devolver videos grandes en una sola llamada a Apps Script.
function apiGetMemoryMediaChunk(idToken, entrada) {
  verificarUsuarioFirebase_(idToken);
  entrada = entrada || {};
  const fileId = String(entrada.fileId || "").trim();
  if (!fileId) throw new Error("Falta el identificador del archivo.");

  const datos = leerDatos_();
  const recuerdo = datos.memories.find(function (item) { return item.driveFileId === fileId; });
  if (!recuerdo) throw new Error("El archivo no está asociado a un recuerdo autorizado.");

  const file = DriveApp.getFileById(fileId);
  const carpeta = obtenerCarpetaArchivos_();
  if (file.isTrashed() || !archivoDentroDeCarpeta_(file, carpeta.getId())) {
    throw new Error("El archivo no pertenece a la carpeta de almacenamiento de esta aplicación.");
  }

  const actualSize = Number(file.getSize() || 0);
  const totalBytes = Number(entrada.totalBytes);
  const start = Number(entrada.start);
  const end = Number(entrada.end);
  if (actualSize > MAX_ARCHIVO_BYTES) throw new Error("El archivo supera el límite de 200 MB que maneja Nuestros recuerdos.");
  if (totalBytes !== actualSize || !Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start < 0 || end < start || end >= totalBytes) {
    throw new Error("El rango solicitado no coincide con el tamaño actual del archivo. Actualizá la página y volvé a intentar.");
  }

  const requestedBytes = end - start + 1;
  if (requestedBytes > MAX_RESUMABLE_CHUNK_BYTES) {
    throw new Error("La parte solicitada es demasiado grande. Volvé a intentar la descarga desde la aplicación.");
  }
  const isLast = end + 1 === totalBytes;
  if (!isLast && requestedBytes % (256 * 1024) !== 0) {
    throw new Error("El rango solicitado no respeta el tamaño de transferencia requerido.");
  }

  const response = UrlFetchApp.fetch(
    "https://www.googleapis.com/drive/v3/files/" + encodeURIComponent(fileId) + "?alt=media",
    {
      method: "get",
      headers: {
        Authorization: "Bearer " + ScriptApp.getOAuthToken(),
        Range: "bytes=" + start + "-" + end
      },
      muteHttpExceptions: true
    }
  );

  const code = response.getResponseCode();
  if (code !== 206) {
    throw new Error("Google Drive no pudo entregar una parte del archivo. Código HTTP: " + code + ". Volvé a intentar la descarga.");
  }

  const bytes = response.getBlob().getBytes();
  if (bytes.length !== requestedBytes) {
    throw new Error("Google Drive entregó una parte incompleta del archivo. Volvé a intentar la descarga.");
  }

  const contentRange = obtenerHeaderRespuesta_(response, "Content-Range");
  if (contentRange) {
    const match = contentRange.match(/^bytes\s+(\d+)-(\d+)\/(\d+)$/i);
    if (!match || Number(match[1]) !== start || Number(match[2]) !== end || Number(match[3]) !== totalBytes) {
      throw new Error("La respuesta de Google Drive no corresponde a la parte solicitada. Volvé a intentar la descarga.");
    }
  }

  return {
    fileId: fileId,
    start: start,
    end: end,
    size: bytes.length,
    totalBytes: totalBytes,
    base64: Utilities.base64Encode(bytes)
  };
}

// Guarda una copia optimizada independiente. El archivo original nunca se modifica.
function apiSaveOptimizedMedia(idToken, id, entrada) {
  verificarUsuarioFirebase_(idToken);
  id = String(id || "").trim();
  entrada = entrada || {};
  const archivo = entrada.file || null;
  const sourceDriveFileId = String(entrada.sourceDriveFileId || "").trim();
  if (!id) throw new Error("Falta el identificador del recuerdo.");
  if (!sourceDriveFileId) throw new Error("Falta identificar la fotografía original.");
  if (!archivo) throw new Error("Falta la versión optimizada de la fotografía.");

  const nombre = normalizarNombreArchivo_(archivo.name || "fotografia_optimizada.webp");
  const mimeType = String(archivo.mimeType || "image/webp").slice(0, 150);
  const base64 = String(archivo.base64 || "");
  const maxOptimizedBytes = 10 * 1024 * 1024;
  if (!nombre || mimeType.indexOf("image/") !== 0) {
    throw new Error("La versión optimizada no tiene un formato de imagen válido.");
  }
  if (!base64) throw new Error("La versión optimizada llegó vacía.");
  if (Number(archivo.size || 0) > maxOptimizedBytes || base64.length > Math.ceil(maxOptimizedBytes * 4 / 3) + 16) {
    throw new Error("La versión optimizada supera el límite de 10 MB.");
  }
  const bytes = Utilities.base64Decode(base64);
  if (bytes.length > maxOptimizedBytes) throw new Error("La versión optimizada supera el límite de 10 MB.");
  const blob = Utilities.newBlob(bytes, mimeType, nombre);

  return conBloqueo_(function () {
    const datos = leerDatos_();
    const index = datos.memories.findIndex(function (recuerdo) { return recuerdo.id === id; });
    if (index < 0) throw new Error("El recuerdo al que pertenece la versión optimizada ya no existe.");
    const recuerdo = datos.memories[index];
    if ((recuerdo.mediaType || "") !== "image" || !recuerdo.driveFileId) {
      throw new Error("Solo se pueden optimizar recuerdos que contienen una fotografía.");
    }
    if (recuerdo.driveFileId !== sourceDriveFileId) {
      throw new Error("La fotografía cambió mientras se preparaba su versión optimizada. Volvé a abrir el recuerdo para actualizarla.");
    }

    const carpeta = obtenerCarpetaArchivos_();
    const original = DriveApp.getFileById(recuerdo.driveFileId);
    if (!archivoDentroDeCarpeta_(original, carpeta.getId())) {
      throw new Error("La fotografía original no pertenece al almacenamiento de esta aplicación.");
    }

    const anteriorId = recuerdo.optimizedDriveFileId || "";
    if (anteriorId) {
      const existente = DriveApp.getFileById(anteriorId);
      if (!archivoDentroDeCarpeta_(existente, carpeta.getId())) {
        throw new Error("La versión optimizada existente no pertenece al almacenamiento de esta aplicación.");
      }
      return {
        id: recuerdo.id,
        optimizedDriveFileId: anteriorId,
        optimizedFileName: recuerdo.optimizedFileName || existente.getName(),
        optimizedFileType: recuerdo.optimizedFileType || existente.getMimeType(),
        updatedAt: recuerdo.updatedAt || "",
        alreadyExists: true
      };
    }
    const nuevoArchivo = carpeta.createFile(blob);
    let actualizado;
    try {
      actualizado = Object.assign({}, recuerdo, {
        optimizedDriveFileId: nuevoArchivo.getId(),
        optimizedFileName: nuevoArchivo.getName(),
        optimizedFileType: nuevoArchivo.getMimeType(),
        updatedAt: new Date().toISOString()
      });
      datos.memories[index] = actualizado;
      escribirDatos_(datos);
    } catch (error) {
      // Si falla la metadata luego de crear el archivo auxiliar, no dejar
      // una copia optimizada huérfana en Drive.
      try {
        nuevoArchivo.setTrashed(true);
      } catch (cleanupError) {
        console.warn("No se pudo limpiar la versión optimizada recién creada:", cleanupError);
      }
      throw error;
    }

    return {
      id: actualizado.id,
      optimizedDriveFileId: actualizado.optimizedDriveFileId,
      optimizedFileName: actualizado.optimizedFileName,
      optimizedFileType: actualizado.optimizedFileType,
      updatedAt: actualizado.updatedAt,
      alreadyExists: false
    };
  });
}

// Recupera únicamente la versión optimizada asociada a un recuerdo autorizado.
function apiGetOptimizedMedia(idToken, fileId) {
  verificarUsuarioFirebase_(idToken);
  fileId = String(fileId || "");
  if (!fileId) throw new Error("Falta el identificador de la fotografía.");

  const datos = leerDatos_();
  const recuerdo = datos.memories.find(function (item) { return item.driveFileId === fileId; });
  if (!recuerdo || (recuerdo.mediaType || "") !== "image") {
    throw new Error("La fotografía no está asociada a un recuerdo autorizado.");
  }
  if (!recuerdo.optimizedDriveFileId) {
    throw new Error("Este recuerdo todavía no tiene una versión optimizada.");
  }

  const carpeta = obtenerCarpetaArchivos_();
  const original = DriveApp.getFileById(recuerdo.driveFileId);
  const optimizada = DriveApp.getFileById(recuerdo.optimizedDriveFileId);
  if (!archivoDentroDeCarpeta_(original, carpeta.getId()) || !archivoDentroDeCarpeta_(optimizada, carpeta.getId())) {
    throw new Error("La fotografía o su versión optimizada no pertenecen al almacenamiento de esta aplicación.");
  }

  const blob = optimizada.getBlob();
  const bytes = blob.getBytes();
  if (bytes.length > 10 * 1024 * 1024) {
    throw new Error("La versión optimizada supera el límite actual de visualización de 10 MB.");
  }
  return {
    dataUrl: "data:" + (blob.getContentType() || "image/webp") + ";base64," + Utilities.base64Encode(bytes),
    size: bytes.length
  };
}

// Devuelve únicamente la miniatura generada por Drive para las tarjetas.
// Nunca modifica ni reemplaza el archivo original almacenado.
function apiGetThumbnail(idToken, fileId) {
  verificarUsuarioFirebase_(idToken);
  fileId = String(fileId || "");
  if (!fileId) throw new Error("Falta el identificador del archivo.");

  const datos = leerDatos_();
  const recuerdo = datos.memories.find(function (item) {
    return item.driveFileId === fileId;
  });
  if (!recuerdo) throw new Error("El archivo no está asociado a un recuerdo autorizado.");
  if ((recuerdo.mediaType || "") !== "image") {
    throw new Error("El archivo solicitado no es una imagen.");
  }

  const file = DriveApp.getFileById(fileId);
  const carpeta = obtenerCarpetaArchivos_();
  if (!archivoDentroDeCarpeta_(file, carpeta.getId())) {
    throw new Error("El archivo no pertenece a la carpeta de almacenamiento de esta aplicación.");
  }

  const thumbnail = file.getThumbnail();
  if (!thumbnail) return { available: false, dataUrl: "" };

  const bytes = thumbnail.getBytes();
  return {
    available: true,
    dataUrl: "data:" + (thumbnail.getContentType() || "image/jpeg") + ";base64," + Utilities.base64Encode(bytes),
    size: bytes.length
  };
}

function normalizarNombreArchivo_(nombre) {
  return String(nombre || "")
    .replace(/[\\/\r\n]/g, "-")
    .replace(/[\u0000-\u001f]/g, "")
    .trim()
    .slice(0, 180);
}

// ---------- Almacenamiento privado en Drive ----------
function obtenerCarpetaRaiz_() {
  return DriveApp.getFolderById(CONFIG.CARPETA_ID);
}

function obtenerCarpetaArchivos_() {
  const raiz = obtenerCarpetaRaiz_();
  const carpetas = raiz.getFoldersByName(CARPETA_ARCHIVOS);
  if (carpetas.hasNext()) return carpetas.next();
  return raiz.createFolder(CARPETA_ARCHIVOS);
}

function obtenerCarpetaPortadas_() {
  const raiz = obtenerCarpetaRaiz_();
  const carpetas = raiz.getFoldersByName(CARPETA_PORTADAS);
  if (carpetas.hasNext()) return carpetas.next();
  return raiz.createFolder(CARPETA_PORTADAS);
}

function obtenerArchivoDatos_() {
  const raiz = obtenerCarpetaRaiz_();
  const archivos = raiz.getFilesByName(ARCHIVO_DATOS);
  if (archivos.hasNext()) return archivos.next();
  return raiz.createFile(ARCHIVO_DATOS, JSON.stringify({ folders: [], memories: [] }), MimeType.PLAIN_TEXT);
}

function leerDatos_() {
  const archivo = obtenerArchivoDatos_();
  const contenido = archivo.getBlob().getDataAsString("UTF-8");
  if (!contenido.trim()) return { folders: [], memories: [] };
  const datos = JSON.parse(contenido);
  if (!Array.isArray(datos.folders)) datos.folders = [];
  if (!Array.isArray(datos.memories)) datos.memories = [];
  return datos;
}

function escribirDatos_(datos) {
  obtenerArchivoDatos_().setContent(JSON.stringify(datos));
}

// ---------- Copias de seguridad semanales del índice JSON ----------

/**
 * Ejecutar manualmente UNA SOLA VEZ desde el editor de Apps Script.
 * Crea una primera copia si todavía no hay una esta semana e instala
 * un activador semanal los domingos, aproximadamente a las 03:00 de Argentina.
 * Repetir esta función no duplica activadores.
 */
function instalarCopiaSemanal() {
  const archivoDatos = obtenerArchivoDatos_();
  const tamanoDatosBytes = archivoDatos.getSize();
  if (tamanoDatosBytes > MAX_JSON_PARA_ROTACION_BYTES) {
    throw new Error(
      "No se instaló la copia semanal porque datos_recuerdos.json ocupa " +
      (tamanoDatosBytes / (1024 * 1024)).toFixed(2) +
      " MB. La rotación segura de las cuatro copias con DriveApp permite escribir hasta 10 MB. " +
      "No se modificó el archivo original ni se instaló el activador."
    );
  }

  const carpetaCopias = obtenerCarpetaCopiasSeguridad_();

  // La primera copia se crea inmediatamente; no hay que esperar al domingo.
  const copiaInicial = crearCopiaSeguridadSemanal();

  const activadoresAnteriores = ScriptApp.getProjectTriggers().filter(function (trigger) {
    return trigger.getHandlerFunction() === "crearCopiaSeguridadSemanal";
  });

  // Crear primero el nuevo activador. Si falla, se conserva el anterior.
  ScriptApp.newTrigger("crearCopiaSeguridadSemanal")
    .timeBased()
    .everyWeeks(1)
    .onWeekDay(ScriptApp.WeekDay.SUNDAY)
    .atHour(3)
    .nearMinute(0)
    .inTimezone(ZONA_HORARIA_COPIAS)
    .create();

  // Eliminar activadores anteriores para que quede solamente uno.
  activadoresAnteriores.forEach(function (trigger) {
    ScriptApp.deleteTrigger(trigger);
  });

  const resultado = {
    ok: true,
    carpeta: carpetaCopias.getName(),
    copiaInicial: copiaInicial.fileName,
    copiaCreadaAhora: copiaInicial.created,
    frecuencia: "Semanal, domingos alrededor de las 03:00",
    zonaHoraria: ZONA_HORARIA_COPIAS,
    maximoCopias: MAX_COPIAS_SEGURIDAD,
    tamanoDatosBytes: tamanoDatosBytes,
    tamanoDatosMB: Number((tamanoDatosBytes / (1024 * 1024)).toFixed(3))
  };

  Logger.log(JSON.stringify(resultado));
  return resultado;
}

/**
 * Genera una copia semanal de datos_recuerdos.json.
 * Si ya existe una copia modificada esta semana, no crea otra.
 * Mantiene exactamente cuatro archivos de copia como máximo: al llegar
 * a cuatro, reutiliza y sobrescribe la copia más antigua en vez de enviarla
 * a la papelera (así no quedan copias antiguas ocupando cuota en Drive).
 */
function crearCopiaSeguridadSemanal() {
  return conBloqueo_(function () {
    const archivoDatos = obtenerArchivoDatos_();
    const contenido = archivoDatos.getBlob().getDataAsString("UTF-8");
    validarContenidoDatosParaCopia_(contenido);

    const carpetaCopias = obtenerCarpetaCopiasSeguridad_();
    const copias = obtenerArchivosCopiaSeguridad_(carpetaCopias);
    const inicioSemana = obtenerInicioSemanaLocal_();
    const hoy = Utilities.formatDate(new Date(), ZONA_HORARIA_COPIAS, "yyyy-MM-dd");

    // Evita una segunda copia si se ejecuta manualmente y luego corre el trigger.
    const copiaDeEstaSemana = copias.find(function (copia) {
      const fechaCopia = obtenerFechaCopiaDesdeNombre_(copia.getName());
      return fechaCopia && fechaCopia >= inicioSemana && fechaCopia <= hoy;
    });

    if (copiaDeEstaSemana) {
      const sinCambios = {
        ok: true,
        created: false,
        fileName: copiaDeEstaSemana.getName(),
        message: "Ya existe una copia de seguridad de esta semana. No se creó otra."
      };
      Logger.log(JSON.stringify(sinCambios));
      return sinCambios;
    }

    const marcaTiempo = Utilities.formatDate(
      new Date(),
      ZONA_HORARIA_COPIAS,
      "yyyy-MM-dd_HH-mm-ss"
    );
    const nombreNuevo = PREFIJO_COPIA_SEGURIDAD + marcaTiempo + ".json";
    let copia;
    let reutilizada = false;

    if (copias.length < MAX_COPIAS_SEGURIDAD) {
      copia = archivoDatos.makeCopy(nombreNuevo, carpetaCopias);
    } else {
      // La lista está ordenada de más nueva a más antigua.
      const masAntigua = copias[copias.length - 1];
      reutilizarArchivoCopia_(masAntigua, contenido, nombreNuevo);
      copia = masAntigua;
      reutilizada = true;
    }

    const resultado = {
      ok: true,
      created: true,
      fileName: copia.getName(),
      fileId: copia.getId(),
      reusedOldest: reutilizada,
      totalCopias: obtenerArchivosCopiaSeguridad_(carpetaCopias).length
    };

    Logger.log(JSON.stringify(resultado));
    return resultado;
  });
}

function obtenerCarpetaCopiasSeguridad_() {
  const raiz = obtenerCarpetaRaiz_();
  const carpetas = raiz.getFoldersByName(CARPETA_COPIAS_SEGURIDAD);
  if (carpetas.hasNext()) return carpetas.next();
  return raiz.createFolder(CARPETA_COPIAS_SEGURIDAD);
}

function obtenerArchivosCopiaSeguridad_(carpeta) {
  const archivos = carpeta.getFiles();
  const copias = [];

  while (archivos.hasNext()) {
    const archivo = archivos.next();
    const nombre = archivo.getName();
    if (
      !archivo.isTrashed() &&
      nombre.indexOf(PREFIJO_COPIA_SEGURIDAD) === 0 &&
      nombre.toLowerCase().endsWith(".json")
    ) {
      copias.push(archivo);
    }
  }

  // El nombre contiene una marca temporal local ISO; ordenarlo como texto
  // mantiene la cronología incluso cuando se reutiliza un archivo existente.
  copias.sort(function (a, b) {
    return b.getName().localeCompare(a.getName());
  });

  return copias;
}

function obtenerFechaCopiaDesdeNombre_(nombre) {
  const coincidencia = String(nombre || "").match(
    /^datos_recuerdos_backup_(\d{4}-\d{2}-\d{2})_\d{2}-\d{2}-\d{2}\.json$/
  );
  return coincidencia ? coincidencia[1] : "";
}

function validarContenidoDatosParaCopia_(contenido) {
  // leerDatos_ considera un archivo vacío como una estructura vacía válida.
  if (!String(contenido || "").trim()) return;

  let datos;
  try {
    datos = JSON.parse(contenido);
  } catch (error) {
    throw new Error("No se creó la copia: datos_recuerdos.json no contiene JSON válido. No se modificó ninguna copia anterior.");
  }

  if (
    !datos ||
    typeof datos !== "object" ||
    Array.isArray(datos) ||
    !Array.isArray(datos.folders) ||
    !Array.isArray(datos.memories)
  ) {
    throw new Error("No se creó la copia: datos_recuerdos.json no tiene la estructura esperada. No se modificó ninguna copia anterior.");
  }
}

function obtenerInicioSemanaLocal_() {
  const hoy = Utilities.formatDate(new Date(), ZONA_HORARIA_COPIAS, "yyyy-MM-dd");
  const partes = hoy.split("-").map(Number);
  const fechaUtc = Date.UTC(partes[0], partes[1] - 1, partes[2]);
  const diaSemana = new Date(fechaUtc).getUTCDay(); // Domingo = 0.
  const inicio = new Date(fechaUtc - diaSemana * 24 * 60 * 60 * 1000);
  return [
    inicio.getUTCFullYear(),
    String(inicio.getUTCMonth() + 1).padStart(2, "0"),
    String(inicio.getUTCDate()).padStart(2, "0")
  ].join("-");
}

function reutilizarArchivoCopia_(archivo, contenidoNuevo, nombreNuevo) {
  const bytesNuevos = Utilities.newBlob(contenidoNuevo, MimeType.PLAIN_TEXT).getBytes().length;
  if (bytesNuevos > MAX_JSON_PARA_ROTACION_BYTES) {
    throw new Error(
      "No se actualizó ninguna copia anterior: datos_recuerdos.json superó el límite de 10 MB " +
      "que DriveApp permite escribir con setContent. Se conservaron las cuatro copias existentes. " +
      "Será necesario adaptar la rotación antes de continuar generando copias."
    );
  }

  const nombreAnterior = archivo.getName();
  const contenidoAnterior = archivo.getBlob().getDataAsString("UTF-8");

  try {
    archivo.setContent(contenidoNuevo);
    archivo.setName(nombreNuevo);
  } catch (error) {
    let errorRollback = null;
    try {
      archivo.setContent(contenidoAnterior);
      archivo.setName(nombreAnterior);
    } catch (rollbackError) {
      errorRollback = rollbackError;
      console.error("No se pudo restaurar la copia anterior después de un error:", rollbackError);
    }

    const detalleRollback = errorRollback
      ? " Además, falló la restauración de la copia previa: " + (errorRollback.message || errorRollback)
      : " La copia previa fue restaurada.";
    throw new Error("No se pudo actualizar la copia de seguridad más antigua. " + detalleRollback + " Error original: " + (error.message || error));
  }
}

function conBloqueo_(callback) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    return callback();
  } finally {
    lock.releaseLock();
  }
}

function archivoDentroDeCarpeta_(archivo, folderId) {
  const padres = archivo.getParents();
  while (padres.hasNext()) {
    if (padres.next().getId() === folderId) return true;
  }
  return false;
}

function enviarArchivoAlaPapeleraSiEsNuestro_(fileId) {
  try {
    const file = DriveApp.getFileById(fileId);
    if (archivoDentroDeCarpeta_(file, obtenerCarpetaArchivos_().getId())) file.setTrashed(true);
  } catch (error) {
    console.warn("No se pudo mover a la papelera un archivo anterior:", fileId, error);
  }
}

// ---------- Diagnóstico y compatibilidad con la prueba anterior ----------
function doPost(e) {
  let resultado;
  try {
    const token = e && e.parameter && e.parameter.token;
    const usuario = verificarUsuarioFirebase_(token);
    resultado = { ok: true, mensaje: "Token validado correctamente.", email: usuario.email };
  } catch (error) {
    resultado = { ok: false, mensaje: error.message || String(error) };
  }
  PropertiesService.getScriptProperties().setProperty("ULTIMO_RESULTADO", JSON.stringify(resultado));
  return respuestaJson_(resultado);
}

function respuestaJson_(datos) {
  return ContentService.createTextOutput(JSON.stringify(datos)).setMimeType(ContentService.MimeType.JSON);
}

function verUltimoResultado() {
  const resultado = PropertiesService.getScriptProperties().getProperty("ULTIMO_RESULTADO");
  Logger.log(resultado || "Todavía no hay resultados.");
}

function comprobarConfiguracion() {
  const carpeta = obtenerCarpetaRaiz_();
  const apiKey = PropertiesService.getScriptProperties().getProperty("FIREBASE_API_KEY");
  if (!apiKey) throw new Error("Falta configurar FIREBASE_API_KEY.");
  Logger.log("Carpeta configurada: " + carpeta.getName());
  Logger.log("ID de la carpeta: " + carpeta.getId());
  Logger.log("Firebase API Key configurada.");
}

function comprobarAccesoCarpeta() {
  const carpeta = obtenerCarpetaRaiz_();
  const prueba = carpeta.createFile("prueba_backend.txt", "Prueba de acceso desde Apps Script.");
  Logger.log(JSON.stringify({
    ok: true,
    nombreCarpeta: carpeta.getName(),
    idCarpeta: carpeta.getId(),
    archivoCreado: prueba.getName(),
    archivoId: prueba.getId()
  }));
}
