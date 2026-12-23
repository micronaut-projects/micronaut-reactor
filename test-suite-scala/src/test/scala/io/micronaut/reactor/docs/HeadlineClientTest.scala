package io.micronaut.reactor.docs

import io.micronaut.context.annotation.Property
import io.micronaut.runtime.server.EmbeddedServer
import io.micronaut.test.extensions.junit5.annotation.MicronautTest
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test

import java.util

@Property(name = "spec.name", value = "HeadlineClientTest")
@MicronautTest
class HeadlineClientTest(server: EmbeddedServer, headlineClient: HeadlineClient):

  @Test
  def theReactorHttpClientRetrievesTheLatestHeadline(): Unit =
    assertEquals("Micronaut Reactor released", headlineClient.latest(server.getURI).block())

  @Test
  def theReactorSseClientStreamsTheEvents(): Unit =
    assertEquals(
      util.List.of("Micronaut Reactor released", "Reactive HTTP clients", "Server sent events"),
      headlineClient.events(server.getURI).collectList().block()
    )

  @Test
  def theReactorStreamingHttpClientStreamsTheJsonHeadlines(): Unit =
    assertEquals(
      util.List.of("Micronaut Reactor released", "Streaming JSON"),
      headlineClient.stream(server.getURI).map(_.get("title")).collectList().block()
    )
