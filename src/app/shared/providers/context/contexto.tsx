import { contextoPrincipal } from "./context";
import type { ContextoProveedorProps } from "../../interfaces/contextInterfaces";
import { projects } from "../../data/projects";
import { skills } from "../../data/skills";
import { data } from "../../data/education";
import { contactItems } from "../../data/contact";

// Los datos son estáticos: el valor se crea una sola vez y evita re-renders de los consumidores.
const value = { projects, skills, data, contactItems };

export function ContextoProveedor({ children }: ContextoProveedorProps) {
  return (
    <contextoPrincipal.Provider value={value}>
      {children}
    </contextoPrincipal.Provider>
  );
}
