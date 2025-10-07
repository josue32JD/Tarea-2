using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Web;

namespace Tarea_2.Models
{
    public class clsUsuario
    {
        [Key]
        public int Id { get; set; }
        [Display(Name = "Nombre completo")]
        public string NombreCompleto { get; set; }

        [Display(Name = "Nombre de usuario")]
        public string NombreUsuario { get; set; }

        [Display(Name = "Contraseña")]
        public string Contrasena { get; set; }
    }
}