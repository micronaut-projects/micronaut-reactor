package io.micronaut.reactor.docs

import io.micronaut.context.annotation.Requires
import io.micronaut.http.MediaType
import io.micronaut.http.annotation.{Controller, Get}
import io.micronaut.http.sse.Event
import org.reactivestreams.Publisher
import reactor.core.publisher.Flux

/** The server the [[HeadlineClient]] example talks to. */
@Requires(property = "spec.name", value = "HeadlineClientTest")
@Controller("/headlines")
class HeadlineController:

  @Get("/latest")
  def latest(): String = "Micronaut Reactor released"

  @Get(value = "/events", produces = Array(MediaType.TEXT_EVENT_STREAM))
  def events(): Publisher[Event[String]] =
    Flux.just("Micronaut Reactor released", "Reactive HTTP clients", "Server sent events").map(Event.of(_))

  @Get(value = "/stream", produces = Array(MediaType.APPLICATION_JSON_STREAM))
  def stream(): Publisher[Headline] =
    Flux.just(Headline("Micronaut Reactor released"), Headline("Streaming JSON"))
