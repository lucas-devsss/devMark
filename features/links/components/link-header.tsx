import { Button } from "@base-ui/react";
import { Plus } from "lucide-react";

export default function LinkHeader() {
  return (
    <header className="px-10 flex items-center justify-between">
      <h1 className="text-3xl">Link List</h1>

      <Button className="flex bg-purple-600 px-4 py-3 rounded-md text-white">
        <Plus />
        Add link
      </Button>
    </header>
  );
}
