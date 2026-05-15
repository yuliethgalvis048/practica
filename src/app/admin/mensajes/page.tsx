import { AdminShell } from "@/components/admin/AdminShell";
import { MessagesList } from "@/components/admin/MessagesList";

export default function AdminMensajesPage() {
  return (
    <AdminShell title="Mensajes de contacto">
      <p className="mb-6 text-sm text-brand-muted">
        Los mensajes enviados desde el formulario de contacto aparecen aquí
        (almacenados en el navegador para esta demo).
      </p>
      <MessagesList />
    </AdminShell>
  );
}
