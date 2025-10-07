using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Web;
using System.Web.Mvc;
using Tarea_2.Models;
using System.IO;

namespace Tarea_2.Controllers
{
    public class EstudiantesController : Controller
    {
        // Ruta del archivo JSON donde se almacenan las tareas
        public readonly string rutaJason = System.Web.HttpContext.Current.Server.MapPath("~/App_Data/Tareas.json");

        // GET: Estudiantes
        // Este método funciona para cargar la lista de tareas desde el JSON y mostrarla en la vista
        public ActionResult Index()
        {
            List<clsResgistroTarea> listaTareas = new List<clsResgistroTarea>();

            // Validación que busca si el archivo JSON existe
            if (System.IO.File.Exists(rutaJason))
            {
                string existeArchivo = System.IO.File.ReadAllText(rutaJason);

                // Validación para verificar si el archivo tiene contenido
                if (!string.IsNullOrEmpty(existeArchivo))
                {
                    listaTareas = JsonConvert.DeserializeObject<List<clsResgistroTarea>>(existeArchivo);

                }
            }

            // Se obtiene el usuario actual de la sesión en este caso va ser el con el usuario y no con el objeto entero
            var usuarioActual = Session["usuario"] as string;
            ViewBag.UsuarioActual = usuarioActual;

            // Se pasa a la vista para poder controlar los permisos de los usuarios loguiados

            return View(listaTareas);
        }

        // GET: Estudiantes/Details/5
        public ActionResult Details(int id)
        {
            return View();
        }

        // GET: Estudiantes/Create
        public ActionResult Create()
        {
            return View();
        }

        // POST: Estudiantes/Create
        // Este método funciona para guardar una nueva tarea.
        [HttpPost]
        public ActionResult Create(clsResgistroTarea tarea)
        {
            try
            {
                // Obtener usuario autenticado de la sesion actual
                var usuarioActual = Session["usuario"] as string;

                //Se validad que haya un usuario autenticado antes de resgistrar una tarea
                if (string.IsNullOrEmpty(usuarioActual))
                {
                    return Json(new { success = false, mensaje = "No se ha iniciado sesión." });
                }

                // Se busca asociar la tarea correspondiente al usuario logueado
                tarea.Estudiante = usuarioActual;

                List<clsResgistroTarea> listaTareas = new List<clsResgistroTarea>();

                // Se validación exista el archivo JSON
                if (System.IO.File.Exists(rutaJason))
                {
                    string existeArchivo = System.IO.File.ReadAllText(rutaJason);
                    //Se verifica que no este en blanco el archivo 
                    if (!string.IsNullOrEmpty(existeArchivo))
                    {
                        // Se deserializa las tareas existentes
                        listaTareas = JsonConvert.DeserializeObject<List<clsResgistroTarea>>(existeArchivo);
                    }
                }

                // Se asigna un ID único a la tarea nueva y la incrementa en 1
                if (listaTareas.Count > 0)
                {
                    tarea.Id = listaTareas[listaTareas.Count - 1].Id + 1;
                }
                else
                {
                    tarea.Id = 1;
                }

                // Agrega la tarea a la lista y la guarda en JSON
                listaTareas.Add(tarea);
                System.IO.File.WriteAllText(rutaJason, JsonConvert.SerializeObject(listaTareas, Formatting.Indented));

                return Json(new { success = true, mensaje = "Tarea subio con éxito." });
            }
            catch (Exception ex)
            {
                return Json(new { success = false, mensaje = "Error al guardar la tarea:" + ex.Message });
            }
        }

        // GET: Estudiantes/Edit/5
        // Metodo  para mostrar la vista de edición de la tarea
        public ActionResult Edit(int id)
        {
            var usuarioActual = Session["usuario"] as string;

            List<clsResgistroTarea> listaTareas = new List<clsResgistroTarea>();

            if (System.IO.File.Exists(rutaJason))
            {
                string existeArchivo = System.IO.File.ReadAllText(rutaJason);
                if (!string.IsNullOrEmpty(existeArchivo))
                {
                    listaTareas = JsonConvert.DeserializeObject<List<clsResgistroTarea>>(existeArchivo);
                }
            }

            // Se buscar la tarea específica por ID
            clsResgistroTarea tarea = null;

            foreach (var dato in listaTareas)
            {
                //Se busca la tarea con el ID indicado
                if (dato.Id == id)
                {
                    tarea = dato;
                    break;
                }
            }

            //Muestra un mensaje de error si no encuentra la tarea
            if (tarea == null)
            {
                return Json(new { success = false, mensaje = "No hay datos de esta tarea" });
            }

            // Valida que si el usuario no tiene permisos para editar la tarea
            if (tarea.Estudiante != usuarioActual)
            {
                return Json(new { success = false, mensaje = "No se puede editar esta tarea " });
            }

            return View(tarea);
        }

        // POST: Estudiantes/Edit/5
        //  Metodo que funciona para actualizar la tarea
        [HttpPost]
        public ActionResult Edit(int id, string titulo, string descripcion, string lenguajes, string urlRepo, string categoria)
        {
            try
            {
                var usuarioActual = Session["usuario"] as string;
                List<clsResgistroTarea> listaTareas = new List<clsResgistroTarea>();

                if (System.IO.File.Exists(rutaJason))
                {
                    string existeArchivo = System.IO.File.ReadAllText(rutaJason);

                    if (!string.IsNullOrEmpty(existeArchivo))
                    {
                        listaTareas = JsonConvert.DeserializeObject<List<clsResgistroTarea>>(existeArchivo);
                    }
                }

                // buscar la tarea por su ID
                clsResgistroTarea tarea = null;

                foreach (var data in listaTareas)
                {
                    if (data.Id == id)
                    {
                        tarea = data;
                        break;
                    }
                }

                if (tarea == null)
                {
                    return Json(new { success = false, mensaje = "Tarea no encontrada." });
                }


                if (tarea.Estudiante != usuarioActual)
                {
                    return Json(new { success = false, mensaje = "No tienes permiso para editar esta tarea." });
                }

                //Se actualiza los datos de la tarea
                tarea.TituloTarea = titulo;
                tarea.Descripcion = descripcion;
                tarea.Lenguajes = lenguajes;
                tarea.UrlRopo = urlRepo;
                tarea.Categorias = categoria;

                // Se guardan los cambios en el JSON
                System.IO.File.WriteAllText(rutaJason, JsonConvert.SerializeObject(listaTareas, Formatting.Indented));

                return Json(new { success = true, mensaje = "Tarea editada con éxito." });

            }
            catch (Exception ex)
            {
                return Json(new { success = false, mensaje = "Error: " + ex.Message });
            }
        }

        // GET: Estudiantes/Delete/5
        // Metodo funciona para mostrar la vista de confirmación de eliminación de una tarea
        public ActionResult Delete(int id)
        {

            var usuarioActual = Session["usuario"] as string;
            List<clsResgistroTarea> listaTareas = new List<clsResgistroTarea>();

            if (System.IO.File.Exists(rutaJason))
            {
                string existeArchivo = System.IO.File.ReadAllText(rutaJason);

                if (!string.IsNullOrEmpty(existeArchivo))
                {
                    listaTareas = JsonConvert.DeserializeObject<List<clsResgistroTarea>>(existeArchivo);
                }
            }

            clsResgistroTarea tarea = null;

            foreach (var data in listaTareas)
            {
                if (data.Id == id)
                {
                    tarea = data;
                    break;
                }
            }

            if (tarea == null)
            {
                return Json(new { success = false, mensaje = "Tarea no encontrada." });
            }


            if (tarea.Estudiante != usuarioActual)
            {
                return Json(new { success = false, mensaje = "No tienes permiso para eliminar esta tarea." });
            }

            return View(tarea);
        }

        // POST: Estudiantes/Delete/5
        // Metodo que sirve para eliminar la tarea seleccionada
        [HttpPost]
        public ActionResult Delete(int id, FormCollection collection)
        {
            try
            {
                var usuarioActual = Session["usuario"] as string;

                List<clsResgistroTarea> listaTareas = new List<clsResgistroTarea>();

                if (System.IO.File.Exists(rutaJason))
                {
                    string archivoExiste = System.IO.File.ReadAllText(rutaJason);

                    if (!string.IsNullOrEmpty(archivoExiste))
                    {
                        listaTareas = JsonConvert.DeserializeObject<List<clsResgistroTarea>>(archivoExiste);    
                    }
                }

                // Se busca la tarea por ID
                clsResgistroTarea tarea = null;

                foreach (var datos in listaTareas)
                {
                    if(datos.Id == id)
                    {
                        tarea = datos;
                        break;
                    }
                }

                if(tarea == null)
                {
                    return Json(new { success = false, mensaje = "Tarea no encontrada." });
                }

                if (tarea.Estudiante != usuarioActual)
                {
                    return Json(new { success = false, mensaje = "No tienes permiso para eliminar esta tarea." });
                }

                // Se eliminar la tarea de la lista y guardar el JSON
                listaTareas.Remove(tarea);
                System.IO.File.WriteAllText(rutaJason, JsonConvert.SerializeObject(listaTareas, Formatting.Indented));

                return Json(new { success = true, mensaje = "Tarea eliminada con éxito." });
            
            }
            catch (Exception ex)
            {
                return Json(new { success = false, mensaje = "Error: " + ex.Message });
            }
        }

        // GET: Estudiantes/ComentarCalificar/5
        // Metodo para mostrar la vista donde un usuario puede comentar o calificar una tarea
        public ActionResult ComentarCalificar(int id)
        {
            List<clsResgistroTarea> listaTareas = new List<clsResgistroTarea>();

            if (System.IO.File.Exists(rutaJason))
            {
                string json = System.IO.File.ReadAllText(rutaJason);
                if (!string.IsNullOrEmpty(json))
                {
                    listaTareas = JsonConvert.DeserializeObject<List<clsResgistroTarea>>(json);
                }
            }

            clsResgistroTarea tarea = null;

            foreach (var datos in listaTareas)
            {
                if (datos.Id == id)
                {
                    tarea = datos;
                    break;
                }
            }

            if (tarea == null)
            {
                return HttpNotFound();
            }

            //  Se optiene el usuario actual y se pasa a la vista
            var usuarioActual = Session["usuario"] as string;
            ViewBag.UsuarioActual = usuarioActual;
            return View(tarea);
        }

        // POST: Estudiantes/ComentarCalificar
        // Metodo para agregar un comentario y calificación a una tarea
        [HttpPost]
        public ActionResult ComentarCalificar(int idTarea, string textoComentario, double calificacion)
        {
            try
            {
                var usuarioActual = Session["usuario"] as string;

                if (string.IsNullOrEmpty(usuarioActual))
                {
                    return Json(new { success = false, mensaje = "No hay sesión iniciada." });
                }


                List<clsResgistroTarea> listaTareas = new List<clsResgistroTarea>();

                if (System.IO.File.Exists(rutaJason))
                {
                    string existeArchivo = System.IO.File.ReadAllText(rutaJason);
                    if (!string.IsNullOrEmpty(existeArchivo))
                    {
                        listaTareas = JsonConvert.DeserializeObject<List<clsResgistroTarea>>(existeArchivo);
                    }
                }

                clsResgistroTarea tarea = null;

                foreach (var datos in listaTareas)
                {
                    if (datos.Id == idTarea)
                    {
                        tarea = datos;
                        break;
                    }
                }

                if (tarea == null)
                {
                    return Json(new { success = false, mensaje = "Tarea no encontrada." });
                }


                if (tarea.Estudiante == usuarioActual)
                {
                    return Json(new { success = false, mensaje = "No puedes calificar tu propia tarea." });
                }

                int nuevoId = 1;

                if (tarea.Comentarios.Count > 0)
                {
                    int idMax = 0;
                    foreach (var data in tarea.Comentarios)
                    {
                        idMax = tarea.Id;
                    }
                    nuevoId = idMax + 1;
                }

                // Se asignan los datos correspondientes a ese comentario
                var comentario = new clsComentarios
                {
                    Id = nuevoId,
                    Estudiante = usuarioActual,
                    Texto = textoComentario,
                    Fecha = DateTime.Now
                };

                //Se agregar el comentario a la tarea
                tarea.Comentarios.Add(comentario);

                // Se agrega calificación a la lista de calificaciones de la tarea
                tarea.Calificaciones.Add(calificacion);

                // Guardar todo en JSON
                System.IO.File.WriteAllText(rutaJason, JsonConvert.SerializeObject(listaTareas, Formatting.Indented));

                return Json(new { success = true, mensaje = "Comentario y calificación agregados con éxito.", calificacionPromedio = tarea.CalificacionPromedio });
            }
            catch (Exception ex)
            {
                return Json(new { success = false, mensaje = "Error: " + ex.Message });
            }
        }
    }
}
