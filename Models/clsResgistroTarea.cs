using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Web;

namespace Tarea_2.Models
{
    public class clsResgistroTarea
    {
        [Key]
        public int Id { get; set; }
        [Display(Name = "Título de la tarea")]
        public string TituloTarea { get; set; }

        [Display(Name = "Descripción")]
        public string Descripcion { get; set; }

        [Display(Name = "Lenguajes utilizados")]
        public string Lenguajes { get; set; }

        [Display(Name = "URL del repositorio")]
        public string UrlRopo { get; set; }

        [Display(Name = "Categorías")]
        public string Categorias { get; set; }

        // Autor de la tarea (usuario autenticado)
        public string Estudiante { get; set; }

        // Calificaciones y comentarios
        public List<double> Calificaciones { get; set; } = new List<double>();
        public List<clsComentarios> Comentarios { get; set; } = new List<clsComentarios>();

        // Calcula automáticamente la calificación promedio
        public double CalificacionPromedio
        {
            get
            {
                // busca si no hay calificaciones
                if (Calificaciones.Count == 0)
                {
                    return 0;
                }

                // Se suman todas las calificaciones
                double suma = 0;
                foreach (var cal in Calificaciones)
                {
                    suma += cal;
                }
                return Math.Round(suma / Calificaciones.Count, 2);
            }
        }


        // Constructor vacío para crear una tarea sin inicializar datos
        public clsResgistroTarea()
        {

        }


        // Constructor con datos para inicializar la tarea
        public clsResgistroTarea(string titulo, string descripcion, string lenguajes, string urlRepositorio, string categoria, string estudiante)
        {
            TituloTarea = titulo;
            Descripcion = descripcion;
            Lenguajes = lenguajes;
            UrlRopo = urlRepositorio;
            Categorias = categoria;
            Estudiante = estudiante;
        }
    }
}
