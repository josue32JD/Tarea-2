using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using Tarea_2.Models;

namespace Tarea_2.Controllers
{
    public class LogginController : Controller
    {
        // Ruta del archivo JSON donde se guardan usuarios
        private readonly string rutaJason = System.Web.HttpContext.Current.Server.MapPath("~/App_Data/Usuarios.json");

        // GET: Loggin
        public ActionResult Index()
        {
            return View();
        }

        // GET: Loggin/Details/5
        public ActionResult Details(int id)
        {
            return View();
        }

        // GET: Loggin/Create
        public ActionResult Create()
        {
            return View();
        }

        // POST: Loggin/Create
        //Metodo para iniciar sesicion
        [HttpPost]
        public ActionResult Create(clsUsuario usuarioLogin)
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

                // Validación que busca al usuario y contraseña)
                clsUsuario usuarioEncontrado = null;

                foreach (var dato in listaUsuarios)
                {
                    if (dato.NombreUsuario.Equals(usuarioLogin.NombreUsuario, StringComparison.OrdinalIgnoreCase)
                        && dato.Contrasena == usuarioLogin.Contrasena)
                    {
                        usuarioEncontrado = dato;
                        //Si lo encuentra sale del bucle
                        break;
                    }
                }

                if (usuarioEncontrado != null)
                {
                    // Se guardaa el nombre de usuario en la sesión
                    Session["usuario"] = usuarioEncontrado.NombreUsuario;
                    // Redirige al Index si la autenticación es correcta
                    return Json(new { success = true, redirectUrl = Url.Action("Index", "Estudiantes") });
                }
                else
                {
                    return Json(new { success = false, mensaje = "Usuario o contraseña incorrectos" });
                }
            }
            catch (Exception ex)
            {
                return Json(new { success = false, mensaje = "Error: " + ex.Message });
            }
        }

        // GET: Loggin/Edit/5
        public ActionResult Edit(int id)
        {
            return View();
        }

        // POST: Loggin/Edit/5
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

        // GET: Loggin/Delete/5
        public ActionResult Delete(int id)
        {
            return View();
        }

        // POST: Loggin/Delete/5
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

        public ActionResult CerrarSesion()
        {
            // Limpiar toda la sesión
            Session.Clear();
            Session.Abandon();

            // Eliminar TODAS las cookies activas
            if (Request.Cookies != null)
            {
                foreach (string cookieName in Request.Cookies.AllKeys)
                {
                    HttpCookie cookie = new HttpCookie(cookieName);
                    cookie.Expires = DateTime.Now.AddDays(-1);
                    cookie.Value = string.Empty;
                    cookie.Path = "/";
                    Response.Cookies.Add(cookie);
                }
            }

            // Redirigir al login
            return RedirectToAction("Create", "Loggin");

        }
    }
}
