class StudentNotFoundError(Exception):
    """Raised when a student ID does not exist."""

class Person:
    def __init__(self, name, age):
        self.name = name
        self.age = age

    def describe(self):
        return f"{self.name}, {self.age} years old"

class Student(Person):                      # Inheritance
    def __init__(self, student_id, name, age, major):
        super().__init__(name, age)
        self.student_id = student_id
        self.major = major
        self.__grades = []                  # Encapsulation (private)

    def add_grade(self, grade):
        if not 0 <= grade <= 100:
            raise ValueError("Grade must be between 0 and 100")
        self.__grades.append(grade)

    @property
    def average(self):
        return round(sum(self.__grades) / len(self.__grades), 1) if self.__grades else 0.0

    def describe(self):                     # Polymorphism (overrides Person)
        return f"[{self.student_id}] {super().describe()} | {self.major} | avg {self.average}"

class GraduateStudent(Student):
    def __init__(self, student_id, name, age, major, thesis):
        super().__init__(student_id, name, age, major)
        self.thesis = thesis

    def describe(self):                     # Polymorphism again
        return super().describe() + f" | thesis: {self.thesis}"

class StudentManager:                       # Object interaction
    def __init__(self):
        self._students = {}

    def add(self, student):
        self._students[student.student_id] = student

    def find(self, student_id):
        if student_id not in self._students:
            raise StudentNotFoundError(f"No student with ID {student_id}")
        return self._students[student_id]

    def remove(self, student_id):
        del self._students[self.find(student_id).student_id]

    def top_student(self):
        return max(self._students.values(), key=lambda s: s.average)

    def list_all(self):
        for s in self._students.values():
            print(s.describe())

if __name__ == "__main__":
    m = StudentManager()
    m.add(Student(1, "Aigerim", 19, "Computer Science"))
    m.add(Student(2, "Daniel", 20, "Economics"))
    m.add(GraduateStudent(3, "Mira", 23, "Data Science", "Loan risk models"))
    for sid, grades in {1: [88, 92, 95], 2: [75, 80, 70], 3: [90, 94]}.items():
        for g in grades:
            m.find(sid).add_grade(g)
    print("--- All students ---")
    m.list_all()
    print("--- Top student ---")
    print(m.top_student().name, m.top_student().average)
    print("--- Error handling ---")
    for action in (lambda: m.find(99), lambda: m.find(1).add_grade(150)):
        try:
            action()
        except (StudentNotFoundError, ValueError) as e:
            print("Error:", e)
    m.remove(2)
    print("--- After removing ID 2 ---")
    m.list_all()