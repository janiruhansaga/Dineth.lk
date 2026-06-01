import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export const dynamic = "force-dynamic";

async function updateStatus(formData: FormData) {
  "use server";
  const id = formData.get("id") as string;
  const status = formData.get("status") as string;
  
  if (id && status) {
    await prisma.pickupRequest.update({
      where: { id },
      data: { status }
    });
    revalidatePath("/admin/dashboard");
  }
}

export default async function Dashboard() {
  const cookieStore = await cookies();
  const session = cookieStore.get("admin_session");

  if (!session) {
    redirect("/admin/login");
  }

  const requests = await prisma.pickupRequest.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Pickup Requests</h1>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 dark:bg-slate-950/50 text-gray-500 dark:text-gray-400 text-sm border-b border-gray-200 dark:border-gray-800">
                <th className="px-6 py-4 font-medium">Date/Time</th>
                <th className="px-6 py-4 font-medium">Client Info</th>
                <th className="px-6 py-4 font-medium">Location</th>
                <th className="px-6 py-4 font-medium">Description</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {requests.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                    No pickup requests found.
                  </td>
                </tr>
              ) : (
                requests.map((req) => (
                  <tr key={req.id} className="hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="text-gray-900 dark:text-white font-medium">
                        {req.pickupDate.toLocaleDateString()}
                      </div>
                      <div className="text-sm text-gray-500">{req.pickupTime}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-gray-900 dark:text-white font-medium">{req.contactName}</div>
                      <div className="text-sm text-gray-500">{req.companyName || "Individual"}</div>
                      <div className="text-sm text-gray-500">{req.phone}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-gray-900 dark:text-white">{req.city}</div>
                      <div className="text-sm text-gray-500 line-clamp-2" title={req.address}>{req.address}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 max-w-xs" title={req.description || "N/A"}>
                        {req.description || "N/A"}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                        ${req.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : ''}
                        ${req.status === 'Scheduled' ? 'bg-blue-100 text-blue-800' : ''}
                        ${req.status === 'Completed' ? 'bg-green-100 text-green-800' : ''}
                      `}>
                        {req.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <form action={updateStatus} className="flex flex-col gap-2">
                        <input type="hidden" name="id" value={req.id} />
                        <select 
                          name="status" 
                          defaultValue={req.status}
                          className="text-sm border border-gray-300 dark:border-gray-700 rounded bg-white dark:bg-slate-900 px-2 py-1 outline-none focus:ring-1 focus:ring-primary-500"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Scheduled">Scheduled</option>
                          <option value="Dispatched">Dispatched</option>
                          <option value="Completed">Completed</option>
                        </select>
                        <button type="submit" className="text-xs bg-gray-100 hover:bg-gray-200 dark:bg-slate-800 dark:hover:bg-slate-700 px-2 py-1 rounded transition-colors">
                          Update
                        </button>
                      </form>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
