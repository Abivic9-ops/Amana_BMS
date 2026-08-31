"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { UserRole, USER_ROLES } from "@/lib/constants";

export interface MockUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  schoolId: string;
  schoolName: string;
  schoolCode: string;
  identifier?: string; // STU-MHS-2024-0042, BST-MHS-001, etc.
  avatarUrl?: string;
  class?: string;
  stream?: string;
}

const MOCK_USERS: Record<UserRole, MockUser> = {
  super_admin: {
    id: "usr_super_01",
    name: "Victor Mwendwa",
    email: "victor@amana.co.ke",
    role: "super_admin",
    schoolId: "sch_all",
    schoolName: "Amana BMS Platform",
    schoolCode: "AMANA",
    identifier: "SUPER-001",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
  },
  school_admin: {
    id: "usr_admin_01",
    name: "Dr. Ezekiel Mutua",
    email: "principal@machakoshigh.ac.ke",
    role: "school_admin",
    schoolId: "sch_mhs_01",
    schoolName: "Machakos High School",
    schoolCode: "MHS",
    identifier: "ADM-MHS-001",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
  },
  bookstorian: {
    id: "usr_book_01",
    name: "Grace Wanjiku",
    email: "library@machakoshigh.ac.ke",
    role: "bookstorian",
    schoolId: "sch_mhs_01",
    schoolName: "Machakos High School",
    schoolCode: "MHS",
    identifier: "BST-MHS-001",
    avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
  },
  staff: {
    id: "usr_staff_01",
    name: "Mr. James Omondi",
    email: "omondi.j@machakoshigh.ac.ke",
    role: "staff",
    schoolId: "sch_mhs_01",
    schoolName: "Machakos High School",
    schoolCode: "MHS",
    identifier: "STAFF-MHS-007",
    class: "Form 3",
    stream: "East",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
  },
  student: {
    id: "usr_stu_01",
    name: "Brian Kiprop",
    email: "brian.kiprop@student.mhs.ac.ke",
    role: "student",
    schoolId: "sch_mhs_01",
    schoolName: "Machakos High School",
    schoolCode: "MHS",
    identifier: "STU-MHS-2024-0042",
    class: "Form 3",
    stream: "East",
    avatarUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
  },
  parent: {
    id: "usr_par_01",
    name: "Mary Cherono",
    email: "mcherono@gmail.com",
    role: "parent",
    schoolId: "sch_mhs_01",
    schoolName: "Machakos High School",
    schoolCode: "MHS",
    identifier: "PAR-MHS-019",
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
  },
};

interface RoleContextType {
  currentRole: UserRole;
  currentUser: MockUser;
  setRole: (role: UserRole) => void;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export function RoleProvider({ children }: { children: React.ReactNode }) {
  const [currentRole, setCurrentRole] = useState<UserRole>("bookstorian");
  const [currentUser, setCurrentUser] = useState<MockUser>(MOCK_USERS.bookstorian);

  const setRole = (role: UserRole) => {
    setCurrentRole(role);
    setCurrentUser(MOCK_USERS[role]);
  };

  return (
    <RoleContext.Provider value={{ currentRole, currentUser, setRole }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRoleContext() {
  const context = useContext(RoleContext);
  if (!context) {
    throw new Error("useRoleContext must be used within a RoleProvider");
  }
  return context;
}
