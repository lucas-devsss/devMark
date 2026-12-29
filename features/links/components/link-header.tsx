import { Button } from "@base-ui/react";
import { Plus } from "lucide-react";

export default function LinkHeader() {
  return (
    <header className="px-10 flex items-center justify-between bg-neutral-100 dark:bg-neutral-900">
      <h1 className="text-3xl">Link List</h1>

      <Button className="flex bg-violet-600 hover:bg-violet-700 px-4 py-3 rounded-md text-white">
        <Plus />
        Add link
      </Button>
    </header>
  );
}
