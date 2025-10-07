using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using Tarea_2.Models;
namespace Tarea_2.Controllers
{
    public class UsuariosController : Controller
    {
        readonly string rutaJason = System.Web.HttpContext.Current.Server.MapPath("~/App_Data/Usuarios.json");

        // GET: Usuarios
        public ActionResult Index()
        {
            return View();
        }

        // GET: Usuarios/Details/5
        public ActionResult Details(int id)
        {
            return View();
        }

        // GET: Usuarios/Create
        public ActionResult Create()
        {
            return View();
        }

        // POST: Usuarios/Create
        [HttpPost]
        public ActionResult Create(clsUsuario usuario)
        {
            try
            {
                List<clsUsuario> listaUsuarios = new List<clsUsuario>();

                if (System.IO.File.Exists(rutaJason))
                {
                    string existeArchivo = System.IO.File.ReadAllText(rutaJason);
                    if (!string.IsNullOrEmpty(existeArchivo))
                    {
                        listaUsuarios = JsonConvert.DeserializeObject<List<clsUsuario>>(existeArchivo);
                    }     
                }

                // Verificar que no exista el nombre de usuario
                foreach (var dato in listaUsuarios)
                {
                    if (dato.NombreUsuario.Equals(usuario.NombreUsuario, StringComparison.OrdinalIgnoreCase))
                    {
                        return Json(new { success = false, mensaje = "El usuario ya existe" });
                    }      
                }

                // Asignar Id autoincrementable
                if (listaUsuarios.Count > 0)
                {
                    usuario.Id = listaUsuarios[listaUsuarios.Count - 1].Id + 1;
                }
                else
                {
                    usuario.Id = 1;
                }

                listaUsuarios.Add(usuario);
                System.IO.File.WriteAllText(rutaJason, JsonConvert.SerializeObject(listaUsuarios, Formatting.Indented));

                return Json(new { success = true, redirectUrl = Url.Action("Create", "Loggin") }, JsonRequestBehavior.AllowGet);
                
            }
            catch (Exception ex)
            {
                return Json(new { success = false, mensaje = "Error: " + ex.Message });
            }
        }

        // GET: Usuarios/Edit/5
        public ActionResult Edit(int id)
        {
            return View();
        }

        // POST: Usuarios/Edit/5
        [HttpPost]
        public ActionResult Edit(int id, FormCollection collection)
        {
            try
            {
                // TODO: Add update logic here

                return RedirectToAction("Index");
            }
            catch
            {
                return View();
            }
        }

        // GET: Usuarios/Delete/5
        public ActionResult Delete(int id)
        {
            return View();
        }

        // POST: Usuarios/Delete/5
        [HttpPost]
        public ActionResult Delete(int id, FormCollection collection)
        {
            try
            {
                // TODO: Add delete logic here

                return RedirectToAction("Index");
            }
            catch
            {
                return View();
            }
        }
    }
}
