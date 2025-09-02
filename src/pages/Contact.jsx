import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Link } from "react-router-dom";

export default function ContactSection() {
  return (
    <section className="pt-28">
      <div className="mx-auto flex flex-col items-center max-w-4xl px-4 lg:px-0">
        <h1 className="mb-4 text-center text-white text-4xl font-[font21] lg:text-5xl">
          Contact Sales
        </h1>
        <p className="text-white text-md">
          We'll help you find the right plan and pricing for your business.
        </p>

        <div className="h-full w-2xl ">
          <form action="" className=" px-4 py-12 font-[font2] ">
            <Card className="mx-auto  p-8">
              <h3 className="text-xl font-semibold">
                Let's get you to the right place
              </h3>
              <p className="mt-2 text-sm">
                Reach out to our sales team! We’re eager to learn more about how
                you plan to use our application.
              </p>

              <div className="**:[&>label]:block  space-y-6 *:space-y-3">
                <div>
                  <Label htmlFor="name" className="space-y-2">
                    Full name
                  </Label>
                  <Input type="text" id="name" required />
                </div>
                <div>
                  <Label htmlFor="email" className="space-y-2">
                    Work Email
                  </Label>
                  <Input type="email" id="email" required />
                </div>
                <div>
                  <Label htmlFor="country" className="space-y-2">
                    Country/Region
                  </Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a country" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">DR Congo</SelectItem>
                      <SelectItem value="2">United States</SelectItem>
                      <SelectItem value="3">France</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="website" className="space-y-2">
                    Company Website
                  </Label>
                  <Input type="url" id="website" />
                </div>
                <div>
                  <Label htmlFor="job" className="space-y-2">
                    Job function
                  </Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a job function" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Finance</SelectItem>
                      <SelectItem value="2">Education</SelectItem>
                      <SelectItem value="3">Legal</SelectItem>
                      <SelectItem value="4">More</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="msg" className="space-y-2">
                    Message
                  </Label>
                  <Textarea id="msg" rows={3} />
                </div>
                <Button>Submit</Button>
              </div>
            </Card>
          </form>
        </div>
      </div>
    </section>
  );
}
