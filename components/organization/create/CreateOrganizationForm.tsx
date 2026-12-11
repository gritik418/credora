"use client";

import { APP_CONFIG } from "@/constants";
import { selectCurrentUser } from "@/features/auth/auth.selectors";
import CreateOrganizationDto from "@/features/organization/dto/create-organization.dto";
import { useCreateOrganizationMutation } from "@/features/organization/organization.api";
import { CreateOrganizationResponseDto } from "@/features/organization/organization.interface";
import CreateOrganizationSchema from "@/features/organization/schemas/create-organization.schema";
import { useAppSelector } from "@/store/hooks";
import { zodResolver } from "@hookform/resolvers/zod";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { Building2, Globe, Loader2, Lock, MapPin } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import z from "zod";

type CreateOrgInputDto = z.input<typeof CreateOrganizationSchema>;
type CreateOrgOutputDto = z.output<typeof CreateOrganizationSchema>;

const industries = [
  "Information Technology",
  "Software Development",
  "Artificial Intelligence",
  "Financial Services",
  "Healthcare",
  "Education",
  "E-commerce",
  "Manufacturing",
  "Telecommunications",
  "Media & Entertainment",
  "Consulting",
  "Marketing & Advertising",
  "Human Resources",
  "Retail",
  "Real Estate",
  "Transportation & Logistics",
  "Government",
  "Non-Profit",
  "Other",
];

const companySizes = [
  { label: "1-10 employees", value: "1-10" },
  { label: "11-50 employees", value: "11-50" },
  { label: "51-200 employees", value: "51-200" },
  { label: "201-500 employees", value: "201-500" },
  { label: "501-1,000 employees", value: "501-1000" },
  { label: "1,001-5,000 employees", value: "1001-5000" },
  { label: "5,001-10,000 employees", value: "5001-10000" },
  { label: "10,000+ employees", value: "10000+" },
];

const inputClass =
  "w-full rounded-xl border border-white/10 bg-white/4 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-indigo-500/50";

const selectClass =
  "w-full rounded-xl border border-white/10 bg-[#15151b] px-4 py-3 text-sm text-white outline-none transition focus:border-indigo-500/50";

const CreateOrganizationForm = () => {
  const [createOrganization, { isLoading }] = useCreateOrganizationMutation();

  const router = useRouter();
  const user = useAppSelector(selectCurrentUser);

  const [useAccountEmail, setUseAccountEmail] = useState(true);

  const {
    register,
    setValue,
    watch,
    setError,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreateOrgInputDto, unknown, CreateOrgOutputDto>({
    defaultValues: {
      name: "",
      supportEmail: "",
      slug: "",
      description: "",
      tagline: "",
      industry: "",
      companySize: undefined,
      foundedYear: undefined,
      logo: "",
      website: "",
      linkedinUrl: "",
      contactEmail: "",
      contactPhone: "",
      city: "",
      state: "",
      country: "",
      isPublic: true,
    },
    mode: "onChange",
    resolver: zodResolver(CreateOrganizationSchema),
  });

  const supportEmail = watch("supportEmail");
  const isPublic = watch("isPublic");

  useEffect(() => {
    if (user?.email && useAccountEmail) {
      setValue("supportEmail", user.email);
    }
  }, [user?.email, useAccountEmail, setValue]);

  const handleEmailToggle = () => {
    const nextValue = !useAccountEmail;

    setUseAccountEmail(nextValue);

    setValue("supportEmail", nextValue ? (user?.email ?? "") : "", {
      shouldValidate: true,
    });
  };

  const handleVisibilityToggle = () => {
    setValue("isPublic", !isPublic, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const onSubmit = async (data: CreateOrgOutputDto) => {
    try {
      const result = await createOrganization(data).unwrap();

      if (result.success) {
        toast.success(result.message || "Organization created successfully.");
        router.replace("/org");
      } else {
        toast.error(result.message || "Failed to create organization.");
      }
    } catch (error: any) {
      if ("data" in (error as FetchBaseQueryError)) {
        const response = (error as FetchBaseQueryError)
          .data as CreateOrganizationResponseDto;

        if (response.errors) {
          Object.entries(response.errors).forEach(([field, message]) => {
            if (message) {
              setError(field as keyof CreateOrganizationDto, {
                type: "server",
                message: message as string,
              });
            }
          });
        } else {
          toast.error(response.message || "Something went wrong.");
        }

        return;
      }

      if (error.status === "FETCH_ERROR") {
        toast.error("Network Error. Please check your connection.");
        return;
      }

      toast.error(error?.data?.message || "Something went wrong.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <section className="space-y-5">
        <div className="flex items-center gap-3 border-b border-white/5 pb-3">
          <Building2 className="h-5 w-5 text-indigo-400" />
          <div>
            <h3 className="text-sm font-semibold text-white">
              Basic information
            </h3>
            <p className="mt-1 text-xs text-white/35">
              Tell people about your organization.
            </p>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-white">
            Organization name
          </label>
          <input
            {...register("name")}
            placeholder="Acme Inc."
            className={inputClass}
          />
          {errors.name && (
            <p className="mt-2 text-xs text-red-400">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-white">
            Organization slug
          </label>
          <div className="flex items-center rounded-xl border border-white/10 bg-white/4 focus-within:border-indigo-500/50">
            <span className="border-r border-white/10 px-4 text-sm text-white/30">
              {APP_CONFIG.DOMAIN}org/
            </span>
            <input
              {...register("slug")}
              placeholder="acme"
              className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-white outline-none placeholder:text-white/25"
            />
          </div>
          {errors.slug && (
            <p className="mt-2 text-xs text-red-400">{errors.slug.message}</p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-white">
            Tagline
            <span className="ml-2 text-xs font-normal text-white/30">
              Optional
            </span>
          </label>
          <input
            {...register("tagline")}
            placeholder="Building technology for a better tomorrow."
            className={inputClass}
          />
          {errors.tagline && (
            <p className="mt-2 text-xs text-red-400">
              {errors.tagline.message}
            </p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-white">
            Description
            <span className="ml-2 text-xs font-normal text-white/30">
              Optional
            </span>
          </label>
          <textarea
            {...register("description")}
            rows={4}
            placeholder="Tell people what your organization does..."
            className={`${inputClass} resize-none`}
          />
          {errors.description && (
            <p className="mt-2 text-xs text-red-400">
              {errors.description.message}
            </p>
          )}
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-white">
              Industry
            </label>
            <select {...register("industry")} className={selectClass}>
              <option value="">Select industry</option>
              {industries.map((industry) => (
                <option key={industry} value={industry}>
                  {industry}
                </option>
              ))}
            </select>
            {errors.industry && (
              <p className="mt-2 text-xs text-red-400">
                {errors.industry.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-white">
              Company size
            </label>
            <select {...register("companySize")} className={selectClass}>
              <option value="">Select company size</option>
              {companySizes.map((size) => (
                <option key={size.value} value={size.value}>
                  {size.label}
                </option>
              ))}
            </select>
            {errors.companySize && (
              <p className="mt-2 text-xs text-red-400">
                {errors.companySize.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-white">
            Founded year
            <span className="ml-2 text-xs font-normal text-white/30">
              Optional
            </span>
          </label>
          <input
            {...register("foundedYear", {
              setValueAs: (value) => (value === "" ? "" : Number(value)),
            })}
            type="number"
            min={1800}
            max={new Date().getFullYear()}
            placeholder="2020"
            className={inputClass}
          />
          {errors.foundedYear && (
            <p className="mt-2 text-xs text-red-400">
              {errors.foundedYear.message}
            </p>
          )}
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex items-center gap-3 border-b border-white/5 pb-3">
          <Globe className="h-5 w-5 text-indigo-400" />
          <div>
            <h3 className="text-sm font-semibold text-white">
              Contact information
            </h3>
            <p className="mt-1 text-xs text-white/35">
              Add your organization's contact details.
            </p>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-white">
            Support email
          </label>

          <div className="rounded-xl border border-white/10 bg-white/2.5 p-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-white">Use my account email</p>
                <p className="mt-1 text-xs text-white/40">
                  {user?.email || "Loading account email..."}
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={useAccountEmail}
                onClick={handleEmailToggle}
                className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                  useAccountEmail ? "bg-indigo-500" : "bg-white/10"
                }`}
              >
                <span
                  className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${
                    useAccountEmail ? "left-6" : "left-1"
                  }`}
                />
              </button>
            </div>

            {!useAccountEmail && (
              <div className="mt-4 border-t border-white/5 pt-4">
                <input
                  {...register("supportEmail")}
                  type="email"
                  placeholder="support@company.com"
                  className={inputClass}
                />
              </div>
            )}

            {useAccountEmail && supportEmail && (
              <div className="mt-4 border-t border-white/5 pt-4">
                <p className="text-xs text-white/35">
                  Support requests will be directed to
                </p>
                <p className="mt-1 text-sm text-white/70">{supportEmail}</p>
              </div>
            )}
          </div>

          {errors.supportEmail && (
            <p className="mt-2 text-xs text-red-400">
              {errors.supportEmail.message}
            </p>
          )}
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-white">
              Contact email
              <span className="ml-2 text-xs font-normal text-white/30">
                Optional
              </span>
            </label>
            <input
              {...register("contactEmail")}
              type="email"
              placeholder="hello@company.com"
              className={inputClass}
            />
            {errors.contactEmail && (
              <p className="mt-2 text-xs text-red-400">
                {errors.contactEmail.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-white">
              Contact phone
              <span className="ml-2 text-xs font-normal text-white/30">
                Optional
              </span>
            </label>
            <input
              {...register("contactPhone")}
              type="tel"
              placeholder="+91 98765 43210"
              className={inputClass}
            />
            {errors.contactPhone && (
              <p className="mt-2 text-xs text-red-400">
                {errors.contactPhone.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-white">
              Website
              <span className="ml-2 text-xs font-normal text-white/30">
                Optional
              </span>
            </label>
            <input
              {...register("website")}
              type="url"
              placeholder="https://example.com"
              className={inputClass}
            />
            {errors.website && (
              <p className="mt-2 text-xs text-red-400">
                {errors.website.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-white">
              LinkedIn URL
              <span className="ml-2 text-xs font-normal text-white/30">
                Optional
              </span>
            </label>
            <input
              {...register("linkedinUrl")}
              type="url"
              placeholder="https://linkedin.com/company/..."
              className={inputClass}
            />
            {errors.linkedinUrl && (
              <p className="mt-2 text-xs text-red-400">
                {errors.linkedinUrl.message}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex items-center gap-3 border-b border-white/5 pb-3">
          <MapPin className="h-5 w-5 text-indigo-400" />
          <div>
            <h3 className="text-sm font-semibold text-white">Location</h3>
            <p className="mt-1 text-xs text-white/35">
              Where is your organization based?
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-white">
              City
            </label>
            <input
              {...register("city")}
              placeholder="New Delhi"
              className={inputClass}
            />
            {errors.city && (
              <p className="mt-2 text-xs text-red-400">{errors.city.message}</p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-white">
              State
            </label>
            <input
              {...register("state")}
              placeholder="Haryana"
              className={inputClass}
            />
            {errors.state && (
              <p className="mt-2 text-xs text-red-400">
                {errors.state.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-white">
            Country
          </label>
          <input
            {...register("country")}
            placeholder="India"
            className={inputClass}
          />
          {errors.country && (
            <p className="mt-2 text-xs text-red-400">
              {errors.country.message}
            </p>
          )}
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex items-center gap-3 border-b border-white/5 pb-3">
          <Globe className="h-5 w-5 text-indigo-400" />
          <div>
            <h3 className="text-sm font-semibold text-white">
              Branding & visibility
            </h3>
            <p className="mt-1 text-xs text-white/35">
              Customize your organization's presence on Credora.
            </p>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-white">
            Logo URL
            <span className="ml-2 text-xs font-normal text-white/30">
              Optional
            </span>
          </label>
          <input
            {...register("logo")}
            type="url"
            placeholder="https://example.com/logo.png"
            className={inputClass}
          />
          {errors.logo && (
            <p className="mt-2 text-xs text-red-400">{errors.logo.message}</p>
          )}
        </div>

        <div className="rounded-xl border border-white/10 bg-white/2.5 p-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 rounded-lg bg-indigo-500/10 p-2">
                {isPublic ? (
                  <Globe className="h-4 w-4 text-indigo-400" />
                ) : (
                  <Lock className="h-4 w-4 text-indigo-400" />
                )}
              </div>

              <div>
                <p className="text-sm font-medium text-white">
                  {isPublic ? "Public organization" : "Private organization"}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-white/40">
                  {isPublic
                    ? "Anyone can discover and view your organization profile."
                    : "Only organization members can discover and view your organization."}
                </p>
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={isPublic}
              onClick={handleVisibilityToggle}
              className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                isPublic ? "bg-indigo-500" : "bg-white/10"
              }`}
            >
              <span
                className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${
                  isPublic ? "left-6" : "left-1"
                }`}
              />
            </button>
          </div>
        </div>
      </section>

      <button
        type="submit"
        disabled={isSubmitting || isLoading}
        className="org-primary-button flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting || isLoading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Creating organization...
          </>
        ) : (
          "Create organization"
        )}
      </button>
    </form>
  );
};

export default CreateOrganizationForm;
