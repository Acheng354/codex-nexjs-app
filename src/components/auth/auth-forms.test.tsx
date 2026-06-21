import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LoginForm } from "./login-form";
import { RegisterForm } from "./register-form";

vi.mock("@/actions/auth", () => ({
  loginAction: vi.fn(),
  registerAction: vi.fn(),
}));

describe("authentication forms", () => {
  it("renders the required login controls", () => {
    render(<LoginForm />);

    expect(screen.getByLabelText("อีเมล")).toBeRequired();
    expect(screen.getByLabelText("รหัสผ่าน")).toBeRequired();
    expect(
      screen.getByRole("button", { name: "เข้าสู่ระบบ" }),
    ).toBeEnabled();
  });

  it("renders the required registration controls", () => {
    render(<RegisterForm />);

    expect(screen.getByLabelText("ชื่อ")).toBeRequired();
    expect(screen.getByLabelText("อีเมล")).toBeRequired();
    expect(screen.getByLabelText("รหัสผ่าน")).toHaveAttribute(
      "minlength",
      "8",
    );
    expect(screen.getByLabelText("ยืนยันรหัสผ่าน")).toBeRequired();
    expect(screen.getByRole("button", { name: "สร้างบัญชี" })).toBeEnabled();
  });
});
