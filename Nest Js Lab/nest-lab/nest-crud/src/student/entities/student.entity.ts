import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
@Entity()
export class Student {
    @PrimaryGeneratedColumn()
     stuid:number;

    @Column()
    stuname:string;

    @Column()
    sturoll:number;

    @Column()
    studept:string;

}
