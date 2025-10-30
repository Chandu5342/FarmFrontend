import React, { useState } from "react";
import { Sprout, ShoppingBag, Heart } from "lucide-react";
import {Modal} from "./ui/Modal";
import {Input} from "./ui/Input";
import {Button} from "./ui/Button";
import { useAuth } from "../contexts/AuthContext";
import { useLanguage } from "../contexts/LanguageContext";
import "bootstrap/dist/css/bootstrap.min.css";

const AuthModal = ({ isOpen, onClose, initialRole = "" }) => {
  const [mode, setMode] = useState("signup");
  const [role, setRole] = useState(initialRole);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const { login, signup } = useAuth();
  const { t } = useLanguage();

  const roles = [
    { value: "farmer", label: t("auth.farmer"), icon: Sprout, color: "success" },
    { value: "buyer", label: t("auth.buyer"), icon: ShoppingBag, color: "primary" },
   // { value: "ngo", label: t("auth.ngo"), icon: Heart, color: "danger" },
    { value: "driver", label: t("auth.driver"), icon: Heart, color: "danger" },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!role) return;
  
    try {
      if (mode === "login") {
        await login(email, password, role);
      } else {
        console.log("calling")
        await signup(email, password, role, name || email.split("@")[0]);
      }
      onClose();
      window.location.href = "/dashboard";
    } catch (error) {
      console.error("Auth error:", error);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="md">
      <div className="mx-auto" style={{ maxWidth: "400px" }}>
        <h2 className="text-center fw-bold mb-4 fs-2 text-dark">
          {mode === "login" ? t("auth.login") : t("auth.signup")}
        </h2>

        <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
          <div>
            <label className="form-label fw-medium text-secondary mb-2">
              {t("auth.role")}
            </label>

            <div className="d-flex justify-content-between gap-2">
              {roles.map((r) => {
                const Icon = r.icon;
                const active = role === r.value;
                return (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => setRole(r.value)}
                    className={`flex-grow-1 border rounded-3 p-3 text-center transition-all ${
                      active
                        ? `border-${r.color} bg-${r.color}-subtle`
                        : "border-light"
                    }`}
                    style={{
                      cursor: "pointer",
                      boxShadow: active
                        ? `0 0 0 2px rgba(25,135,84,0.15)`
                        : "none",
                    }}
                  >
                    <Icon
                      size={24}
                      className={`mb-2 ${
                        active ? `text-${r.color}` : "text-secondary"
                      }`}
                    />
                    <div
                      className={`fw-medium small ${
                        active ? `text-${r.color}` : "text-muted"
                      }`}
                    >
                      {r.label}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {mode === "signup" && (
            <Input
              label="Name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
            />
          )}

          <Input
            label={t("auth.email")}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            required
          />

          <Input
            label={t("auth.password")}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />

          <Button type="submit" className="w-100" size="lg" disabled={!role}>
            {t("auth.continue")}
          </Button>
        </form>

        <div className="text-center mt-3">
          <button
            type="button"
            onClick={() => setMode(mode === "login" ? "signup" : "login")}
            className="btn btn-link text-success fw-medium p-0"
          >
            {mode === "login"
              ? "Don't have an account? Sign up"
              : "Already have an account? Login"}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default AuthModal;
