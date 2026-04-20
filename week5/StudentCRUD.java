import java.sql.*;
import java.util.Scanner;

public class StudentCRUD {
    static final String URL  = "jdbc:mysql://localhost:3306/studentdb";
    static final String USER = "root";
    static final String PASS = "Ande@2006"; // change this

    static Connection con() throws Exception {
        Class.forName("com.mysql.cj.jdbc.Driver");
        Connection c = DriverManager.getConnection(URL, USER, PASS);
        System.out.println("Database Connected Successfully");
        return c;
    }

    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(System.in);
        while (true) {
            System.out.println("\n1. Insert Student\n2. View Students\n3. Update Student\n4. Delete Student\n5. Exit");
            System.out.print("Choose option: ");
            int ch = sc.nextInt();

            if (ch == 1) {
                System.out.print("Name: "); String name = sc.next();
                System.out.print("Email: "); String email = sc.next();
                System.out.print("Age: "); int age = sc.nextInt();
                Connection c = con();
                PreparedStatement ps = c.prepareStatement("INSERT INTO students(name,email,age) VALUES(?,?,?)");
                ps.setString(1, name); ps.setString(2, email); ps.setInt(3, age);
                ps.executeUpdate();
                System.out.println("Student Inserted Successfully");
                c.close();

            } else if (ch == 2) {
                Connection c = con();
                ResultSet rs = c.createStatement().executeQuery("SELECT * FROM students");
                System.out.println("\n--- STUDENT LIST ---");
                while (rs.next())
                    System.out.println(rs.getInt("id") + " " + rs.getString("name") + " " + rs.getString("email") + " " + rs.getInt("age"));
                c.close();

            } else if (ch == 3) {
                System.out.print("Student ID: "); int id = sc.nextInt();
                System.out.print("New Name: "); String name = sc.next();
                System.out.print("New Email: "); String email = sc.next();
                System.out.print("New Age: "); int age = sc.nextInt();
                Connection c = con();
                PreparedStatement ps = c.prepareStatement("UPDATE students SET name=?,email=?,age=? WHERE id=?");
                ps.setString(1, name); ps.setString(2, email); ps.setInt(3, age); ps.setInt(4, id);
                ps.executeUpdate();
                System.out.println("Student Updated Successfully");
                c.close();

            } else if (ch == 4) {
                System.out.print("Student ID: "); int id = sc.nextInt();
                Connection c = con();
                PreparedStatement ps = c.prepareStatement("DELETE FROM students WHERE id=?");
                ps.setInt(1, id);
                ps.executeUpdate();
                System.out.println("Student Deleted Successfully");
                c.close();

            } else {
                System.out.println("Bye!");
                break;
            }
        }
    }
}


//javac -cp ".;mysql-connector-j-9.6.0.jar" StudentCRUD.java
//java -cp ".;mysql-connector-j-9.6.0.jar" StudentCRUD
