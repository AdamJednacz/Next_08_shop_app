"use client";

import { useEffect } from "react";
import { Button, Form, Input, InputNumber, Select } from "antd";
import { CLOTHES_TYPES, COLOR_HEXES, SIZES, type ProductInput } from "@/types";
import { COLOR_NAMES, TYPE_LABELS } from "@/lib/catalog";
import type { ProductFormProps } from "@/types/admin";

import styles from "./ProductForm.module.scss";
const DEFAULTS: Partial<ProductInput> = { size: "M", type: "T-shirt", color: "#000000", stock: 10, description: "" };

const ProductForm = ({
  initial,
  serverErrors,
  pending,
  onSubmit,
}: ProductFormProps) => {
  const [form] = Form.useForm<ProductInput>();

  useEffect(() => {
    form.setFields(Object.entries(serverErrors).map(([name, error]) => ({ name: name as keyof ProductInput, errors: [error] })));
  }, [serverErrors, form]);

  return (
    <Form form={form} layout="vertical" initialValues={initial ?? DEFAULTS} onFinish={onSubmit} requiredMark="optional">
      <Form.Item label="Nazwa" name="name" rules={[{ required: true, message: "Podaj nazwę" }]}>
        <Input maxLength={80} />
      </Form.Item>

      <Form.Item label="Opis" name="description">
        <Input.TextArea rows={3} maxLength={500} showCount />
      </Form.Item>

      <div className={styles.row}>
        <Form.Item label="Cena (zł)" name="price" rules={[{ required: true, message: "Podaj cenę" }]}>
          <InputNumber min={0} precision={0} style={{ width: "100%" }} />
        </Form.Item>
        <Form.Item label="Stan magazynu" name="stock" rules={[{ required: true, message: "Podaj ilość" }]}>
          <InputNumber min={0} precision={0} style={{ width: "100%" }} />
        </Form.Item>
        <Form.Item label="Rozmiar" name="size">
          <Select options={SIZES.map((s) => ({ value: s, label: s }))} />
        </Form.Item>
        <Form.Item label="Rodzaj" name="type">
          <Select options={CLOTHES_TYPES.map((t) => ({ value: t, label: TYPE_LABELS[t] }))} />
        </Form.Item>
      </div>

      <Form.Item label="Materiał" name="material" rules={[{ required: true, message: "Podaj materiał" }]}>
        <Input maxLength={80} placeholder="np. 100% bawełna" />
      </Form.Item>

      <Form.Item label="Kolor" name="color">
        <Select
          options={COLOR_HEXES.map((c) => ({
            value: c,
            label: (
              <span className={styles.option}>
                <span className={styles.swatch} style={{ background: c }} />
                {COLOR_NAMES[c]}
              </span>
            ),
          }))}
        />
      </Form.Item>

      <Button type="primary" htmlType="submit" loading={pending} block>
        {initial ? "Zapisz zmiany" : "Dodaj produkt"}
      </Button>
    </Form>
  );
};

export default ProductForm;
