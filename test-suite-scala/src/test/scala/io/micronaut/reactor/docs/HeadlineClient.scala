package io.micronaut.reactor.docs

// tag::imports[]
import io.micronaut.http.HttpRequest
import io.micronaut.reactor.http.client.{ReactorHttpClient, ReactorSseClient, ReactorStreamingHttpClient}
import jakarta.inject.Singleton
import reactor.core.publisher.{Flux, Mono}

import java.net.URI
import java.util
// end::imports[]

// tag::class[]
@Singleton
class HeadlineClient(
  httpClient: ReactorHttpClient, // regular client
  sseClient: ReactorSseClient, // server sent events
  streamingClient: ReactorStreamingHttpClient // streaming
):

  def latest(server: URI): Mono[String] =
    httpClient.retrieve(HttpRequest.GET[Any](server.resolve("/headlines/latest")))

  def events(server: URI): Flux[String] =
    sseClient.eventStream(HttpRequest.GET[Any](server.resolve("/headlines/events")), classOf[String])
      .map(_.getData)

  def stream(server: URI): Flux[util.Map[String, Object]] =
    streamingClient.jsonStream(HttpRequest.GET[Any](server.resolve("/headlines/stream")))
// end::class[]
