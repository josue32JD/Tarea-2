using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Web;

namespace Tarea_2.Models
{
    public class clsComentarios
    {
        [Key]
        public int Id { get; set; }
        public string Estudiante { get; set; }
        public string Texto { get; set; }
        public DateTime Fecha { get; set; } = DateTime.Now;
    }
}