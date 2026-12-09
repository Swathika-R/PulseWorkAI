describe("Jest Matchers Testing", () => {

    // 1. toBe() - Checks primitive equality
    test("toBe matcher", () => {
        const age = 20
        expect(age).toBe(20)
    })

    // 2. toEqual() - Checks deep equality of objects
    test("toEqual matcher", () => {
        const user = {
            name: "Haritha",
            role: "member"
        }

        expect(user).toEqual({
            name: "Haritha",
            role: "member"
        })
    })

    // 3. toBeTruthy() - Checks truthy values
    test("toBeTruthy matcher", () => {
        const name = "Haritha"

        expect(name).toBeTruthy()
    })

    // 4. toBeFalsy() - Checks falsy values
    test("toBeFalsy matcher", () => {
        const isLoggedIn = false

        expect(isLoggedIn).toBeFalsy()
    })

    // 5. toContain() - Checks whether an array contains a value
    test("toContain matcher", () => {
        const courses = ["Java", "Python", "React"]

        expect(courses).toContain("React")
    })

    // 6. toHaveLength() - Checks length
    test("toHaveLength matcher", () => {
        const courses = ["Java", "Python", "React"]

        expect(courses).toHaveLength(3)
    })

    // 7. toThrow() - Checks whether a function throws an error
    test("toThrow matcher", () => {
        const checkAge = () => {
            throw new Error("Invalid age")
        }

        expect(checkAge).toThrow("Invalid age")
    })

    // 8. toHaveProperty() - Checks whether an object has a property
    test("toHaveProperty matcher", () => {
        const user = {
            name: "Haritha",
            role: "member",
            age: 20
        }

        expect(user).toHaveProperty("name")
        expect(user).toHaveProperty("role", "member")
    })

})