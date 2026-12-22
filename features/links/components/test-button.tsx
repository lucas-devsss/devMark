
"use client"

import { testConnection } from "@/features/links/actions/test-connection";
import { Button } from "@/components/ui/button";

export function TestConnectionButton() {
  async function handleTest() {
    const result = await testConnection();

    console.log(result);
  }
  
  return <Button onClick={handleTest}>Testar conexão</Button>;
}