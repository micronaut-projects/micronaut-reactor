import { Property } from "java:io.micronaut.context.annotation";
import { EmbeddedServer } from "java:io.micronaut.runtime.server";
import { MicronautTest } from "java:io.micronaut.test.extensions.junit5.annotation";
import { Inject } from "java:jakarta.inject";
import { Assertions, Test } from "java:org.junit.jupiter.api";
import { HeadlineClient } from "./HeadlineClient";

@Property({ name: "spec.name", value: "HeadlineClientTest" })
@MicronautTest
export class HeadlineClientTest {

    @Inject
    private server!: EmbeddedServer;

    @Inject
    private headlineClient!: HeadlineClient;

    @Test
    async theReactorHttpClientRetrievesTheLatestHeadline(): Promise<void> {
        Assertions.assertEquals("Micronaut Reactor released", await this.headlineClient.latest(this.server.getURI()));
    }

    @Test
    async theReactorSseClientStreamsTheEvents(): Promise<void> {
        const events: (string | null)[] = [];
        for await (const event of this.headlineClient.events(this.server.getURI())) {
            events.push(event);
        }
        Assertions.assertEquals("Micronaut Reactor released, Reactive HTTP clients, Server sent events", events.join(", "));
    }

    @Test
    async theReactorStreamingHttpClientStreamsTheJsonHeadlines(): Promise<void> {
        const titles: string[] = [];
        for await (const headline of this.headlineClient.stream(this.server.getURI())) {
            titles.push(headline.get("title"));
        }
        Assertions.assertEquals("Micronaut Reactor released, Streaming JSON", titles.join(", "));
    }
}
