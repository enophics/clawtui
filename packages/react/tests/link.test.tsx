import { describe, expect, test, beforeEach, afterEach } from "bun:test"
import { act } from "react"
import { testRender } from "../src/test-utils.js"

let testSetup: Awaited<ReturnType<typeof testRender>>

describe("Link Rendering Tests", () => {
  beforeEach(async () => {
    if (testSetup) {
      act(() => {
        testSetup.renderer.destroy()
      })
    }
  })

  afterEach(() => {
    if (testSetup) {
      act(() => {
        testSetup.renderer.destroy()
      })
    }
  })

  test("should render link with href correctly", async () => {
    await act(async () => {
      testSetup = await testRender(
        <text>
          Visit <a href="https://github.com/enophics/clawtui">https://github.com/enophics/clawtui</a> for more info
        </text>,
        {
          width: 50,
          height: 5,
        },
      )
    })

    await testSetup.renderOnce()
    const frame = testSetup.captureCharFrame()

    expect(frame).toContain("Visit https://github.com/enophics/clawtui for more info")
  })

  test("should render styled link with underline", async () => {
    await act(async () => {
      testSetup = await testRender(
        <text>
          <u>
            <a href="https://github.com/enophics/clawtui" fg="blue">
              https://github.com/enophics/clawtui
            </a>
          </u>
        </text>,
        {
          width: 50,
          height: 5,
        },
      )
    })

    await testSetup.renderOnce()
    const frame = testSetup.captureCharFrame()

    expect(frame).toContain("https://github.com/enophics/clawtui")
  })

  test("should render link inside text with other elements", async () => {
    await act(async () => {
      testSetup = await testRender(
        <text>
          Check out <a href="https://github.com/enophics/clawtui">GitHub</a> and{" "}
          <a href="https://github.com/enophics/clawtui">our website</a>
        </text>,
        {
          width: 60,
          height: 5,
        },
      )
    })

    await testSetup.renderOnce()
    const frame = testSetup.captureCharFrame()

    expect(frame).toContain("GitHub")
    expect(frame).toContain("our website")
  })
})
