import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";

export function CreateLinkForm() {
  return (
    <Dialog>
      <form>
        <DialogTrigger
          render={
            <Button className="cursor-pointer flex bg-violet-600 hover:bg-violet-700 px-4 py-3 rounded-md text-white">
              <Plus />
              Add link
            </Button>
          }
        />
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className={"text-xl"}>Add your link</DialogTitle>
            <DialogDescription>
              Paste the URL of the page you want to save.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="url">URL</Label>
              <Input
                id="url"
                name="url"
                className="text-sm"
                placeholder="https://mywebsite.com"
              />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose
              className={"cursor-pointer"}
              render={<Button variant="outline">Cancel</Button>}
            />
            <Button className={"cursor-pointer"} type="submit">
              Save link
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
