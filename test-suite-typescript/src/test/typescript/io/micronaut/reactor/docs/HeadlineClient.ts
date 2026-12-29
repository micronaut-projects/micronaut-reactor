// tag::imports[]
import { HttpRequest } from "java:io.micronaut.http";
import { ReactorHttpClient, ReactorSseClient, ReactorStreamingHttpClient } from "java:io.micronaut.reactor.http.client";
import { Inject, Singleton } from "java:jakarta.inject";
import { String as JavaString } from "java:java.lang";
import { URI } from "java:java.net";
import { Map as JavaMap } from "java:java.util";
// end::imports[]

// tag::class[]
@Singleton
export class HeadlineClient {

    @Inject private httpClient!: ReactorHttpClient; // regular client
    @Inject private sseClient!: ReactorSseClient; // server sent events
    @Inject private streamingClient!: ReactorStreamingHttpClient; // streaming

    async latest(server: URI): Promise<string | null> {
        return await this.httpClient.retrieve(HttpRequest.GET(server.resolve("/headlines/latest")));
    }

    async *events(server: URI): AsyncIterable<string | null> {
        const events = this.sseClient.eventStream(HttpRequest.GET(server.resolve("/headlines/events")), JavaString);
        for await (const event of events) {
            yield event.getData();
        }
    }

    async *stream(server: URI): AsyncIterable<JavaMap<string, any>> {
        yield* this.streamingClient.jsonStream(HttpRequest.GET(server.resolve("/headlines/stream")));
    }
}
// end::class[]
