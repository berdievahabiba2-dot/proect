"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Icon from "@/components/ui/Icon";
import ErrorText from "@/components/ui/ErrorText";
import { useCreateWorkspace } from "@/hooks/useWorkspaces";

const schema = z.object({
  name: z.string().trim().min(1, "Enter a workspace name").max(100),
  slug: z
    .string()
    .min(2, "At least 2 characters")
    .max(50)
    .regex(/^[a-z0-9-]+$/, "Lowercase letters, numbers and dashes only"),
});

type FormValues = z.infer<typeof schema>;

export default function CreateWorkspaceForm() {
  const router = useRouter();
  const createWorkspace = useCreateWorkspace();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", slug: "" },
  });

  function onSubmit(values: FormValues) {
    createWorkspace.mutate(values, {
      onSuccess: (workspace) => router.push(`/workspaces/${workspace.slug}`),
    });
  }

  return (
    <section className="flex flex-wrap items-center gap-8 rounded-xl border border-line bg-mist-100 p-7">
      <div className="flex-[1_1_280px]">
        <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
          <Icon name="plus" size={22} />
        </span>
        <h2 className="mt-3.5 text-xl font-semibold">Create a new workspace</h2>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">You become the owner. You can invite members by email after it&apos;s created.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-[1_1_420px] flex-col gap-3.5">
        <label className="label">
          Workspace name
          <input type="text" placeholder="Product Lab" {...register("name")} className="input h-[46px] px-3.5" />
          {errors.name && <span className="text-xs font-medium text-clay-700">{errors.name.message}</span>}
        </label>
        <label className="label">
          URL slug
          <span className="flex h-[46px] items-center overflow-hidden rounded-lg border border-slate-200 bg-white">
            <span className="flex h-full items-center border-r border-slate-200 bg-slate-50 px-3 text-sm font-medium text-slate-500">taskflow.app/</span>
            <input type="text" placeholder="product-lab" {...register("slug")} className="h-full min-w-0 flex-1 px-3 text-[15px] font-normal text-ink outline-none" />
          </span>
          {errors.slug ? (
            <span className="text-xs font-medium text-clay-700">{errors.slug.message}</span>
          ) : (
            <span className="flex items-center gap-1.5 text-xs font-medium text-sage-700">
              <Icon name="check" size={14} />
              Lowercase letters, numbers and dashes only
            </span>
          )}
        </label>
        <ErrorText error={createWorkspace.error} />
        <div className="flex justify-end">
          <button type="submit" disabled={createWorkspace.isPending} className="btn btn-primary h-[46px] px-5">
            {createWorkspace.isPending ? "Creating…" : "Create workspace"}
            <Icon name="arrowRight" size={16} />
          </button>
        </div>
      </form>
    </section>
  );
}