export type UserRole =
  | "super_admin"
  | "school_admin"
  | "bookstorian"
  | "staff"
  | "student"
  | "parent";

export interface RoleConfig {
  label: string;
  description: string;
  defaultRoute: string;
  badgeVariant: "default" | "secondary" | "outline" | "destructive";
}

export const USER_ROLES: Record<UserRole, RoleConfig> = {
  super_admin: {
    label: "Super Admin",
    description: "Platform Owner God-View & Governance",
    defaultRoute: "/super-admin/dashboard",
    badgeVariant: "destructive",
  },
  school_admin: {
    label: "School Administration",
    description: "Principal, Deputy & Governance Oversight",
    defaultRoute: "/school-admin/dashboard",
    badgeVariant: "default",
  },
  bookstorian: {
    label: "Bookstorian",
    description: "School Book Custodian & Daily Operations",
    defaultRoute: "/bookstorian/dashboard",
    badgeVariant: "secondary",
  },
  staff: {
    label: "Staff / Teacher",
    description: "Class & Subject Level Book Visibility",
    defaultRoute: "/staff/dashboard",
    badgeVariant: "outline",
  },
  student: {
    label: "Student",
    description: "Enrolled Learner Personal Book Record",
    defaultRoute: "/student/dashboard",
    badgeVariant: "outline",
  },
  parent: {
    label: "Parent / Guardian",
    description: "Child Visibility & Direct Fine Payments",
    defaultRoute: "/parent/dashboard",
    badgeVariant: "outline",
  },
};

export const KENYAN_COUNTIES = [
  "Baringo", "Bomet", "Bungoma", "Busia", "Elgeyo-Marakwet", "Embu", "Garissa",
  "Homa Bay", "Isiolo", "Kajiado", "Kakamega", "Kericho", "Kiambu", "Kilifi",
  "Kirinyaga", "Kisii", "Kisumu", "Kitui", "Kwale", "Laikipia", "Lamu",
  "Machakos", "Makueni", "Mandera", "Marsabit", "Meru", "Migori", "Mombasa",
  "Murang'a", "Nairobi", "Nakuru", "Nandi", "Narok", "Nyamira", "Nyandarua",
  "Nyeri", "Samburu", "Siaya", "Taita-Taveta", "Tana River", "Tharaka-Nithi",
  "Trans Nzoia", "Turkana", "Uasin Gishu", "Vihiga", "Wajir", "West Pokot"
];
