import { Requires } from "java:io.micronaut.context.annotation";
import { MediaType } from "java:io.micronaut.http";
import { Controller, Get } from "java:io.micronaut.http.annotation";
import { Event } from "java:io.micronaut.http.sse";
import { Headline } from "./Headline";

/**
 * The server the HeadlineClient example talks to.
 */
@Requires({ property: "spec.name", value: "HeadlineClientTest" })
@Controller("/headlines")
export class HeadlineController {

    @Get("/latest")
    latest(): string {
        return "Micronaut Reactor released";
    }

    @Get({ value: "/events", produces: MediaType.TEXT_EVENT_STREAM })
    async *events(): AsyncIterable<Event<string>> {
        yield Event.of("Micronaut Reactor released");
        yield Event.of("Reactive HTTP clients");
        yield Event.of("Server sent events");
    }

    @Get({ value: "/stream", produces: MediaType.APPLICATION_JSON_STREAM })
    async *stream(): AsyncIterable<Headline> {
        yield new Headline("Micronaut Reactor released");
        yield new Headline("Streaming JSON");
    }
}
