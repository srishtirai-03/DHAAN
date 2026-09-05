import { createContext, useContext, useReducer, useCallback } from "react";
import {
  farmers,
  insuranceApplications,
  discrepancyTickets,
  fieldAgents,
  verifications,
  trackRecords,
  notifications as mockNotifications,
  recentActivity,
} from "../data/mockData";

const AppContext = createContext(null);

const initialState = {
  isAuthenticated: false,
  user: null,
  farmers: [...farmers],
  insurance: [...insuranceApplications],
  tickets: discrepancyTickets.map((t) => ({ ...t })),
  agents: fieldAgents.map((a) => ({ ...a })),
  verifications: verifications.map((v) => ({ ...v })),
  trackRecords: [...trackRecords],
  notifications: mockNotifications.map((n) => ({ ...n })),
  recentActivity: [...recentActivity],
};

function appReducer(state, action) {
  switch (action.type) {
    case "LOGIN":
      return {
        ...state,
        isAuthenticated: true,
        user: { name: "Admin User", email: action.payload.email, role: "Admin" },
      };

    case "LOGOUT":
      return { ...state, isAuthenticated: false, user: null };

    case "ASSIGN_AGENT": {
      const { ticketId, agentId } = action.payload;
      return {
        ...state,
        tickets: state.tickets.map((t) =>
          t.ticketId === ticketId ? { ...t, status: "Assigned", assignedAgentId: agentId } : t
        ),
        agents: state.agents.map((a) =>
          a.agentId === agentId
            ? { ...a, assignedTickets: a.assignedTickets + 1, availability: "On Field" }
            : a
        ),
      };
    }

    case "START_VERIFICATION": {
      const { ticketId } = action.payload;
      return {
        ...state,
        tickets: state.tickets.map((t) =>
          t.ticketId === ticketId ? { ...t, status: "Under Verification" } : t
        ),
      };
    }

    case "SUBMIT_VERIFICATION": {
      const { ticketId, verification } = action.payload;
      const ticket = state.tickets.find((t) => t.ticketId === ticketId);
      return {
        ...state,
        tickets: state.tickets.map((t) =>
          t.ticketId === ticketId ? { ...t, status: "Resolved" } : t
        ),
        verifications: [
          ...state.verifications,
          { ...verification, ticketId, status: "Resolved" },
        ],
        agents: state.agents.map((a) =>
          a.agentId === ticket?.assignedAgentId
            ? {
                ...a,
                assignedTickets: Math.max(0, a.assignedTickets - 1),
                completedVerifications: a.completedVerifications + 1,
                availability: a.assignedTickets <= 1 ? "Available" : a.availability,
              }
            : a
        ),
      };
    }

    case "MARK_NOTIFICATION_READ":
      return {
        ...state,
        notifications: state.notifications.map((n) =>
          n.id === action.payload ? { ...n, read: true } : n
        ),
      };

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const login = useCallback((email) => {
    dispatch({ type: "LOGIN", payload: { email } });
  }, []);

  const logout = useCallback(() => {
    dispatch({ type: "LOGOUT" });
  }, []);

  const assignAgent = useCallback((ticketId, agentId) => {
    dispatch({ type: "ASSIGN_AGENT", payload: { ticketId, agentId } });
  }, []);

  const startVerification = useCallback((ticketId) => {
    dispatch({ type: "START_VERIFICATION", payload: { ticketId } });
  }, []);

  const submitVerification = useCallback((ticketId, verification) => {
    dispatch({ type: "SUBMIT_VERIFICATION", payload: { ticketId, verification } });
  }, []);

  const markNotificationRead = useCallback((id) => {
    dispatch({ type: "MARK_NOTIFICATION_READ", payload: id });
  }, []);

  const value = {
    ...state,
    login,
    logout,
    assignAgent,
    startVerification,
    submitVerification,
    markNotificationRead,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
