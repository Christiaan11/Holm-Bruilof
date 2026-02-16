"use client";

import { useReducer, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { AdminDashboard } from "./admin-dashboard";
import { getAllInvitations } from "@/app/actions/rsvp";
import type { InvitationDocument } from "@/lib/schemas";

interface State {
  invitations: InvitationDocument[];
  loading: boolean;
}

type Action =
  | { type: "LOADING" }
  | { type: "LOADED"; invitations: InvitationDocument[] };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "LOADING":
      return { ...state, loading: true };
    case "LOADED":
      return { invitations: action.invitations, loading: false };
  }
}

export default function AdminPage() {
  const [state, dispatch] = useReducer(reducer, {
    invitations: [],
    loading: true,
  });

  useEffect(() => {
    let cancelled = false;
    getAllInvitations().then((data) => {
      if (!cancelled) dispatch({ type: "LOADED", invitations: data });
    });
    return () => { cancelled = true; };
  }, []);

  const refresh = () => {
    dispatch({ type: "LOADING" });
    getAllInvitations().then((data) => {
      dispatch({ type: "LOADED", invitations: data });
    });
  };

  if (state.loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-sage" />
      </div>
    );
  }

  return <AdminDashboard invitations={state.invitations} onRefresh={refresh} />;
}
