"use client";

import "@ant-design/v5-patch-for-react-19";
import { ConfigProvider } from "antd";
import plPL from "antd/locale/pl_PL";
import type { AdminThemeProps } from "@/types/admin";

import { variables } from "@/styles/variables";
const AdminTheme = ({ children }: AdminThemeProps) => {
  return (
    <ConfigProvider
      locale={plPL}
      theme={{
        token: {
          colorPrimary: variables.ink,
          colorLink: variables.ink,
          borderRadius: variables.radius,
          fontFamily: variables.fontSans,
          colorBorder: variables.line,
        },
      }}
    >
      {children}
    </ConfigProvider>
  );
};

export default AdminTheme;
